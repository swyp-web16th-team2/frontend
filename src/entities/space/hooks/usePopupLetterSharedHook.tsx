import { useCallback, useEffect, useRef, useState } from "react"
import { io } from "socket.io-client";
import type { Socket } from "socket.io-client"

import { useParams } from "react-router-dom"

import { useSharedLetterStore } from "../store/useSharedLetterStore";

import { SvgKakaoLogo } from "@/shared/icon/svg.kakao";
import { SvgUrlCopy } from "@/shared/icon/svg.url.copy";
import { FormatPromiseSchedule } from "../lib/formatPromiseSchedule";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { Portal } from "@/shared/ui/Portal";
import { SnackBar } from "@/shared/ui/SnackBar";
import { SvgCircleCheckedBrandDefault } from "@/shared/icon/svg.circle.checked";
import { useKakaoShareSdk } from "@/entities/kakaoShared/useKakaoShareSdk";
import { API_GET_IS_KAKAO_SHARED } from "@/entities/kakaoShared/api/api.get.isKakaoShared";
import { useSpaceInqueryHook } from "./useSpaceInqueryHook";

interface USE_POPUP_LETTER_SHARED_HOOK {
    popupHideCallback : () => void
    successCallback : () => void
    isOpen : boolean
    captureLetterPaper?: (capture: (element: HTMLElement) => Promise<string>) => Promise<string | undefined>
}

interface PREPARED_KAKAO_SHARE {
    key : string
    url : string
    width : number
    height : number
}

type KAKAO_SHARE_PREPARE_STATUS = "preparing" | "ready" | "failed"

const KAKAO_SHARE_PREPARE_TIMEOUT_MS = 10000;

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
    return new Promise<T>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error("카카오톡 공유 준비 시간 초과")), timeoutMs);
        promise.then(
            value => {
                clearTimeout(timer);
                resolve(value);
            },
            error => {
                clearTimeout(timer);
                reject(error);
            },
        );
    });
}

export const usePopupLetterSharedHook = ({ popupHideCallback, successCallback, isOpen, captureLetterPaper } : USE_POPUP_LETTER_SHARED_HOOK) => {

    useKakaoShareSdk(isOpen);

    const [shareError, setShareError] = useState("")
    const [sharedSuccessText, SetSharedSuccessText] = useState("");

    const [kakaoSharePrepareState, SetKakaoSharePrepareState] = useState<{ key : string, status : KAKAO_SHARE_PREPARE_STATUS } | null>(null);

    const socket = useRef<Socket | null>(null);

    const preparedKakaoShareRef = useRef<PREPARED_KAKAO_SHARE | null>(null);

    const preparingKakaoShareRef = useRef<{ key : string, promise : Promise<PREPARED_KAKAO_SHARE | null> } | null>(null);

    const lastKakaoShareClickAtRef = useRef(-Infinity);

    /** 카카오톡 공유를 누른 뒤 아직 완료 처리되지 않은 상태 */
    const kakaoShareRequestedRef = useRef(false);

    /** 이번 공유를 GET으로 이미 완료 처리했는지. 뒤늦게 온 소켓 이벤트를 한 번 더 처리하지 않기 위해 사용 */
    const recoveredByGetRef = useRef(false);

    /** 공유 전 서버의 sharedAt. undefined=아직 모름, null=아직 공유한 적 없음, 값=이미 공유한 모임(GET만으로는 새 공유를 구분할 수 없음) */
    const baselineSharedAtRef = useRef<string | null | undefined>(undefined);

    const loadingBaselineRef = useRef<Promise<void> | null>(null);

    const { roomId } = useParams();

    const { spaceInquery, RefetchSpaceImnquery } = useSpaceInqueryHook();

    const letterPaperRef = useSharedLetterStore(state => state.letterPaperRef);
    
    const shareUrl = `${window.location.origin}/space/invitation/${roomId}`;

    const shareContentKey = [
        roomId,
        spaceInquery?.meeting.name ?? "",
        spaceInquery?.meeting.scheduledAt ?? "",
        spaceInquery?.hostNickname ?? "",
    ].join("|");

    const isKakaoSharePreparing = kakaoSharePrepareState?.key !== shareContentKey ||
        kakaoSharePrepareState.status === "preparing";

    function Connect(roomId : string, onSubscribed? : () => void){
        socket.current?.emit("kakao:share:subscribe",roomId, (ack: { subscribed: boolean; spaceId?: string }) => {
            if (!ack?.subscribed) {
                console.warn('kakao:share:subscribe 실패:', roomId);
            }
            onSubscribed?.();
        })
    }

    const Disconnect = useCallback(() => {
        socket.current?.disconnect();
        socket.current = null;
    }, []);

    async function waitForKakaoShareSdk() {
        const startedAt = Date.now();

        while (!window.Kakao?.Share || !window.Kakao?.isInitialized?.()) {
            if (Date.now() - startedAt > 5000) {
                throw new Error("Kakao Share SDK is unavailable");
            }
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    async function PrepareKakaoShare() {
        if (preparedKakaoShareRef.current?.key === shareContentKey) {
            return preparedKakaoShareRef.current;
        }
        if (preparingKakaoShareRef.current?.key === shareContentKey) {
            return preparingKakaoShareRef.current.promise;
        }
        if (!captureLetterPaper && !letterPaperRef?.isConnected) {
            return null;
        }

        const key = shareContentKey;

        const promise = (async (): Promise<PREPARED_KAKAO_SHARE | null> => {
            // 이미지 준비의 성공·실패와 관계없이, 기준값 조회가 끝난 뒤에 공유 버튼을 엽니다.
            const baselineLoaded = withTimeout(LoadSharedAtBaseline(), KAKAO_SHARE_PREPARE_TIMEOUT_MS).catch(() => undefined);

            try {
                const work = (async () => {
                    const [{ toPng }] = await Promise.all([import("html-to-image"), document.fonts?.ready]);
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
                        : letterPaperRef?.isConnected ? await capture(letterPaperRef) : undefined;
                    if (!dataUrl) {
                        throw new Error("초대장 이미지를 생성하지 못했습니다.");
                    }

                    const blob = await fetch(dataUrl).then(res => res.blob());

                    const file = new File([blob], "image.png", {
                        type : "image/png"
                    });

                    const dataTransfer = new DataTransfer();

                    dataTransfer.items.add(file);

                    await waitForKakaoShareSdk();

                    const response = await window.Kakao.Share.uploadImage({
                        file: dataTransfer.files
                    });

                    const { url, width, height } = response.infos.original;

                    return { key, url, width, height } as PREPARED_KAKAO_SHARE;
                })();

                const prepared = await withTimeout(work, KAKAO_SHARE_PREPARE_TIMEOUT_MS);
                await baselineLoaded;

                if (preparingKakaoShareRef.current?.key === key) {
                    preparedKakaoShareRef.current = prepared;
                    SetKakaoSharePrepareState({ key, status: "ready" });
                }
                return prepared;
            } catch (error) {
                console.log("usePopupLetterSharedHook : 카카오톡 공유 준비 실패", error);
                await baselineLoaded;
                if (preparingKakaoShareRef.current?.key === key) {
                    SetKakaoSharePrepareState({ key, status: "failed" });
                }
                return null;
            } finally {
                if (preparingKakaoShareRef.current?.key === key) {
                    preparingKakaoShareRef.current = null;
                }
            }
        })();

        preparingKakaoShareRef.current = { key, promise };
        SetKakaoSharePrepareState({ key, status: "preparing" });

        return promise;
    }

    /** iOS에서는 클릭 이벤트 안에서 바로 앱 실행 링크로 이동해야 카카오톡이 열리므로, 이미지 캡처·업로드는 클릭 전에 미리 끝내 둡니다. */
    function OnClickKakaoShareCallback(e : React.MouseEvent) {
        const fallback = "카카오톡 공유가 어려워요. URL 복사를 이용해 주세요."
        if (navigator.onLine === false || !window.Kakao?.Share) {
            setShareError(fallback)
            return
        }
        setShareError("")

        if (e.timeStamp - lastKakaoShareClickAtRef.current < 1000) return;
        lastKakaoShareClickAtRef.current = e.timeStamp;
        kakaoShareRequestedRef.current = true;
        recoveredByGetRef.current = false;

        try {
            sendInvitation()
        } catch {
            kakaoShareRequestedRef.current = false
            setShareError(fallback)
        }
    }

    function sendInvitation() {
        const prepared = preparedKakaoShareRef.current?.key === shareContentKey
            ? preparedKakaoShareRef.current
            : null;

        const title = `${spaceInquery?.meeting.name??""}에 초대합니다`;
        const description = `${FormatPromiseSchedule(spaceInquery?.meeting.scheduledAt??"")}\n우리 함께 하지 않을래요?`;
        const link = { mobileWebUrl: shareUrl, webUrl: shareUrl };
        const serverCallbackArgs = { shareRequestId: roomId };

        if (prepared) {
            window.Kakao.Share.sendDefault({
                objectType: "feed",
                content: {
                    title,
                    description,
                    imageUrl: prepared.url,
                    imageWidth: prepared.width,
                    imageHeight: prepared.height,
                    link,
                },
                serverCallbackArgs,
            });
            return;
        }

        // feed는 이미지가 필수라, 이미지 준비에 실패했으면 텍스트 메시지로 보내고 다음 공유를 위해 다시 준비합니다.
        window.Kakao.Share.sendDefault({
            objectType: "text",
            text: `${title}\n${description}`,
            link,
            serverCallbackArgs,
        });
        void PrepareKakaoShare();
    }

    async function OnClickUrlCopyCallback() {
        try {
            await navigator.clipboard.writeText(shareUrl)
            setShareError("")
            SetSharedSuccessText("URL을 복사했어요!");
            successCallback();
            popupHideCallback();

            const timer = setTimeout(() => {
                SetSharedSuccessText("");
                clearTimeout(timer);
            }, 2000);
        } catch {
            setShareError("복사할 수 없어요. 아래 주소를 직접 복사해 주세요.")
        }
    }

    /** 백그라운드 레이어 클릭 이벤트(닉네임 버튼 닫기) */
    function OnClickLayerCallback(e : React.MouseEvent<HTMLDivElement>) {
        if(e.target !== e.currentTarget) return

        setShareError("")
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
                                <button data-ga-button="카카오톡 초대장 공유" type="button" onClick={OnClickKakaoShareCallback} disabled={isKakaoSharePreparing} aria-busy={isKakaoSharePreparing} className="disabled:opacity-40">
                                    <SvgKakaoLogo/>
                                    <span className="text-text-secondary text-body">카카오톡</span>
                                </button>
                                <button data-ga-button="초대장 링크 복사" onClick={OnClickUrlCopyCallback} type="button">
                                    <SvgUrlCopy/>
                                    <span className="text-text-secondary text-body">URL 복사</span>
                                </button>
                            </div>
                            {shareError && (
                                <div role="alert" className="mt-[16px] text-label">
                                    <p>{shareError}</p>
                                    <input aria-label="초대 주소" className="mt-[8px] w-full" readOnly value={shareUrl} onFocus={e => e.target.select()}/>
                                </div>
                            )}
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

    function HandleKakaoShareSuccess(sharedAt?: string | null) {
        kakaoShareRequestedRef.current = false;
        // 이제 이미 공유한 모임이므로, 다음 공유는 GET으로 판단하지 않습니다.
        baselineSharedAtRef.current = sharedAt ?? undefined;

        popupHideCallback();
        successCallback();
        
        SetSharedSuccessText("초대장을 공유했어요!");

        const timer = setTimeout(() => {
            SetSharedSuccessText("");
            clearTimeout(timer);
        }, 2000);
    }

    /** 클릭 전에 미리 기준값을 받아 둡니다(클릭 핸들러는 동기여야 해서 클릭 시점엔 조회하지 않음). */
    function LoadSharedAtBaseline() {
        if (baselineSharedAtRef.current !== undefined) return Promise.resolve();

        loadingBaselineRef.current ??= API_GET_IS_KAKAO_SHARED(roomId as string)
            .then(status => {
                // 조회 중에 공유를 눌렀다면 이번 공유가 섞인 값일 수 있어 쓰지 않습니다.
                if (kakaoShareRequestedRef.current || baselineSharedAtRef.current !== undefined) return;
                baselineSharedAtRef.current = status?.sharedAt ?? null;
            })
            .catch(error => {
                console.log("usePopupLetterSharedHook : 공유 기준값 조회 실패", error);
            })
            .finally(() => {
                loadingBaselineRef.current = null;
            });

        return loadingBaselineRef.current;
    }

    /** 놓친 완료 복구. '이번 클릭'이 아니라 '이 화면에서 모임이 처음 공유됐는지'를 확인합니다. 첫 공유를 놓친 뒤 다시 눌렀다 취소해도 이미 공유된 모임이므로 완료로 처리합니다. */
    async function RecoverKakaoShareSuccess() {
        if (!kakaoShareRequestedRef.current) return;

        // 기준값을 모르거나 이미 공유한 모임이면 GET으로는 이번 공유 여부를 알 수 없어 소켓 이벤트에만 맡깁니다.
        if (baselineSharedAtRef.current !== null) return;

        const requestedClickAt = lastKakaoShareClickAtRef.current;

        try {
            const status = await API_GET_IS_KAKAO_SHARED(roomId as string);
            // 조회하는 사이 소켓 이벤트가 먼저 처리했거나 공유를 새로 눌렀으면, 이 응답은 쓰지 않습니다.
            if (!status?.sharedAt || !kakaoShareRequestedRef.current || lastKakaoShareClickAtRef.current !== requestedClickAt) return;

            recoveredByGetRef.current = true;
            HandleKakaoShareSuccess(status.sharedAt);
        } catch (error) {
            console.log("usePopupLetterSharedHook : 공유 상태 복구 실패", error);
        }
    }

    useEffect(() => {

        if (!socket.current) {
            socket.current = io(import.meta.env.VITE_LETTER_SHARED_SOCKET_URL, {
                path : "/socket.io",
                transports : ["websocket", "polling"],
                 withCredentials: true,
            });

            socket.current.on("connect_error", (err) => {
                console.log("connect_error due to", err);
            });

            socket.current.on("kakao:share:success", data => {
                if (recoveredByGetRef.current) {
                    recoveredByGetRef.current = false;
                    return;
                }
                HandleKakaoShareSuccess(data?.sharedAt);
                console.log("카카오톡 공유 완료", data);
            });
        }

        const currentSocket = socket.current;

        // 구독이 끝나기 전에 조회하면 그 사이의 완료를 놓칠 수 있어, 구독 응답을 받은 뒤 조회합니다.
        const handleConnect = () => {
            Connect(roomId as string, () => void RecoverKakaoShareSuccess());
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState !== "visible") return;

            // 소켓이 아직 끊겨 있으면 구독 응답이 늦으므로 바로 한 번 더 조회합니다.
            void RecoverKakaoShareSuccess();
            handleConnect();
        };

        currentSocket?.on("connect", handleConnect);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            currentSocket?.off("connect", handleConnect);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };

    },[]);

    useEffect(() => {
        if (!isOpen) return;

        // 모임 정보 조회가 실패했던 경우, 공유 화면을 열 때 다시 조회합니다. 조회되면 shareContentKey가 바뀌어 준비가 시작됩니다.
        if (!spaceInquery) {
            void RefetchSpaceImnquery();
            return;
        }

        const timer = setTimeout(() => {
            void PrepareKakaoShare();
        }, 0);

        return () => {
            clearTimeout(timer);
        };
    }, [isOpen, shareContentKey, letterPaperRef]);

    return { PopupElement, Connect, Disconnect, OnClickKakaoShareCallback, SnackbarElement, isKakaoSharePreparing }
}
