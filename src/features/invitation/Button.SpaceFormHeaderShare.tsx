import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useParams } from "react-router-dom";

import { usePopupLetterSharedHook } from "@/entities/space/hooks/usePopupLetterSharedHook";

import { twMerge } from "@/shared/util/twMerge"
import { FormatPromiseSchedule } from "@/entities/space/lib/formatPromiseSchedule";

import { SvgShared } from "@/shared/icon/svg.shared"
import { LetterPaper } from "@/entities/space/ui/LetterPaper";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";

export const BtnSpaceFormHeaderShare = ({ className, children } : CLASS_APPEND_COMPONENT) => {

    const { roomId } = useParams();

    const [ isPopup, SetIsPopup ] = useState(false);

    const [isCapturing, setIsCapturing] = useState(false);
    
    const letterPaperRef = useRef<HTMLDivElement>(null);

    const { spaceInquery } = useSpaceInqueryHook();

    const { PopupElement, Connect, Disconnect, SnackbarElement } = usePopupLetterSharedHook({
        popupHideCallback : () => SetIsPopup(false),
        successCallback : () => SetIsPopup(false),
        isOpen : isPopup,
        captureLetterPaper: async capture => {
            if (letterPaperRef.current) return;

            flushSync(() => setIsCapturing(true));
            try {
                if (letterPaperRef.current) return await capture(letterPaperRef.current);
            } finally {
                setIsCapturing(false);
            }
        },
    });

    useEffect(() => {
        Connect(roomId as string);

        return () => Disconnect();
    },[]);

    return (
        <>
            <button type="button" aria-label="초대장 공유 열기" data-ga-button="초대장 공유 열기" onClick={() => SetIsPopup(true)} className={twMerge("", className??"")}>
                <SvgShared/>
            </button>
            {isPopup && PopupElement()}
            <SnackbarElement />
            {isCapturing && (
                <div className="pointer-events-none opacity-0" aria-hidden="true">
                    {children}
                    <LetterPaper
                        ref={letterPaperRef}
                        title="모임을 만들었어요!"
                        subText={`함께 하고 싶은 멤버에게 초대장을 보내고\n취향 수집을 시작해 보세요!`}
                        spaceHost={spaceInquery?.hostNickname??""}
                        spaceName={spaceInquery?.meeting.name??""}
                        spacePromiseSchedule={FormatPromiseSchedule(spaceInquery?.meeting.scheduledAt??"")}
                    />
                </div>
            )}
        </>
    )
}
