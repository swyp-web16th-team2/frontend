import { useCallback, useEffect, useRef, useState } from "react"
import { io } from "socket.io-client";
import type { Socket } from "socket.io-client"

import { useHref, useParams } from "react-router-dom"

import { toPng } from "html-to-image";

import { useSharedLetterStore } from "../store/useSharedLetterStore";

import { SvgKakaoLogo } from "@/shared/icon/svg.kakao";
import { SvgUrlCopy } from "@/shared/icon/svg.url.copy";
import { FormatPromiseSchedule } from "../util/formatPromiseSchedule";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { Portal } from "@/shared/ui/Portal";
import { SnackBar } from "@/shared/ui/SnackBar";
import { SvgCircleCheckedBrandDefault } from "@/shared/icon/svg.circle.checked";
import { useSpaceInqueryHook } from "./useSpaceInqueryHook";

interface USE_POPUP_LETTER_SHARED_HOOK {
    popupHideCallback : () => void
    successCallback : () => void
    captureLetterPaper?: (capture: (element: HTMLElement) => Promise<string>) => Promise<string | undefined>
}

export const usePopupLetterSharedHook = ({ popupHideCallback, successCallback, captureLetterPaper } : USE_POPUP_LETTER_SHARED_HOOK) => {

    const [sharedSuccessText, SetSharedSuccessText] = useState("");

    const socket = useRef<Socket | null>(null);

    const { roomId } = useParams();

    const { spaceInquery } = useSpaceInqueryHook();

    const letterPaperRef = useSharedLetterStore(state => state.letterPaperRef);

    const invitationPath = useHref(`/space/invitation/${roomId}`);
    const shareUrl = new URL(invitationPath, window.location.origin).href;

    function Connect(roomId : string){
        socket.current?.emit("kakao:share:subscribe",roomId, (ack: { subscribed: boolean; spaceId?: string }) => {
            if (!ack?.subscribed) {
                console.warn('kakao:share:subscribe 실패:', roomId);
            }
        })
    }

    const Disconnect = useCallback(() => {
        socket.current?.disconnect();
        socket.current = null;
    }, []);

    async function OnClickKakaoShareCallback() {

        const capture = (element: HTMLElement) => toPng(element, {
            pixelRatio: 2,
            cacheBust: false,
            style: {
                margin: "0",
                boxShadow: "none"
            }
        });

        const dataUrl = captureLetterPaper
            ? await captureLetterPaper(capture)
            : letterPaperRef && await capture(letterPaperRef);
        if (!dataUrl) return;

        const blob = await fetch(dataUrl).then(res => res.blob());
        
        const file = new File([blob], "image.png", {
            type : "image/png"
        });

        const dataTransfer = new DataTransfer();

        dataTransfer.items.add(file);

        const response = await window.Kakao.Share.uploadImage({
            file: dataTransfer.files
        });

        const { url, width, height } = response.infos.original;

        window.Kakao.Share.sendDefault({
            objectType: "feed",
            content: {
                title: `${spaceInquery?.meeting.name??""}에 초대합니다`,
                description: `
                    ${FormatPromiseSchedule(spaceInquery?.meeting.scheduledAt??"")}\n우리 함께 하지 않을래요?
                `,
                imageUrl: url,
                imageWidth: width,
                imageHeight: height,
                link: {
                    mobileWebUrl: shareUrl,
                    webUrl: shareUrl,
                },
            },
            serverCallbackArgs: {
                shareRequestId: roomId
            },
        });
    }

    function OnClickUrlCopyCallback() {
        navigator.clipboard.writeText(shareUrl)
        .then(() => {
            SetSharedSuccessText("URL을 복사했어요!");
            successCallback();
            popupHideCallback();

            const timer = setTimeout(() => {
                SetSharedSuccessText("");
                clearTimeout(timer);
            }, 2000);
        })
        .catch(err => {
            console.log("usePopupLetterSharedHook : clipboard 공유 실패", err)
            popupHideCallback()
        })
    }

    /** 백그라운드 레이어 클릭 이벤트(닉네임 버튼 닫기) */
    function OnClickLayerCallback(e : React.MouseEvent<HTMLDivElement>) {
        if(e.target !== e.currentTarget) return

        popupHideCallback();
    }

    const PopupElement = () => {
        return (
                <>
                    <BackgroundLayer onClick={OnClickLayerCallback}>
                        <article className="w-[300px] p-[40px_20px] text-center bg-bg-surface rounded-[20px]">
                            <h2 className="text-text-primary text-sub-title">
                                함께할 멤버에게 <br />
                                초대장을 보내볼까요?
                            </h2>
                            <p className="text-text-secondary text-label mt-[8px]">
                                링크를 받은 멤버는 초대장을 확인하고 <br/>
                                모임에 참여할 수 있어요!
                            </p>
                            <div className="flex justify-center gap-[32px] mt-[32px] [&>button]:flex [&>button]:flex-col [&>button]:items-center [&>button>span]:mt-[16px]">
                                <button type="button" onClick={OnClickKakaoShareCallback}>
                                    <SvgKakaoLogo/>
                                    <span className="text-text-secondary text-body">카카오톡</span>
                                </button>
                                <button onClick={OnClickUrlCopyCallback} type="button">
                                    <SvgUrlCopy/>
                                    <span className="text-text-secondary text-body">URL 복사</span>
                                </button>
                            </div>
                        </article>
                    </BackgroundLayer>
                    {/* {
                        sharedSuccessText && 
                        <Portal portalId="portal-snackbar">
                            <SnackBar className="absolute bottom-[64px]" icon={<SvgCircleCheckedBrandDefault/>} contents={sharedSuccessText}/>
                        </Portal>
                    } */}
                </>
            )
    };

    const SnackbarElement = ({ className = "absolute bottom-[64px]" } : { className? : string }) => {

        if(!sharedSuccessText) return <></>

        return <Portal portalId="portal-snackbar">
            <SnackBar className={className} icon={<SvgCircleCheckedBrandDefault/>} contents={sharedSuccessText}/>
        </Portal>
    }

    useEffect(() => {

        if(socket.current) return

        socket.current = io(import.meta.env.VITE_LETTER_SHARED_SOCKET_URL, {
            path : "/socket.io",
            transports : ["websocket", "polling"],
             withCredentials: true,
        });

        // socket.current?.on("connect",() => {
        // });

        socket.current?.on("connect_error", (err) => {
            console.log("connect_error due to", err);
        });

        socket.current?.on("kakao:share:success", data => {
            popupHideCallback();
            successCallback();
            SetSharedSuccessText("초대장을 공유했어요!");

            const timer = setTimeout(() => {
                SetSharedSuccessText("");
                clearTimeout(timer);
            }, 2000);

            console.log("카카오톡 공유 완료", data);
        });

    },[]);

    return { PopupElement, Connect, Disconnect, OnClickKakaoShareCallback, SnackbarElement }
}
