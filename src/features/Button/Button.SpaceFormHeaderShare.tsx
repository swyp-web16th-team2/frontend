import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useParams } from "react-router-dom";

import { usePopupLetterSharedHook } from "@/entities/space/hooks/usePopupLetterSharedHook";

import { twMerge } from "@/shared/util/twMerge"
import { FormatPromiseSchedule } from "@/entities/space/util/formatPromiseSchedule";

import { SvgShared } from "@/shared/icon/svg.shared"
import { LetterPaper } from "@/entities/space/ui/LetterPaper";

export const BtnSpaceFormHeaderShare = ({ className } : CLASS_APPEND_COMPONENT) => {

    const { roomId } = useParams();

    const [ isPopup, SetIsPopup ] = useState(false);

    const [isCapturing, setIsCapturing] = useState(false);
    const letterPaperRef = useRef<HTMLDivElement>(null);

    const { popupElement, Connect, Disconnect, SnackbarElement } = usePopupLetterSharedHook({
        popupHideCallback : () => SetIsPopup(false),
        successCallback : () => SetIsPopup(false),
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
            <button onClick={() => SetIsPopup(true)} className={twMerge("", className??"")}>
                <SvgShared/>
            </button>
            {isPopup && popupElement}
            <SnackbarElement />
            {isCapturing && (
                <div className="pointer-events-none opacity-0" aria-hidden="true">
                    <LetterPaper
                        ref={letterPaperRef}
                        spaceHost="모임장"
                        spaceName="모임이름"
                        spacePromiseSchedule={FormatPromiseSchedule(new Date().toISOString())}
                    />
                </div>
            )}
            {/* {
                sharedSuccessText && <SnackBar className="absolute bottom-[64px]" icon={<SvgCircleCheckedBrandDefault/>} contents={sharedSuccessText}/>
            } */}
        </>
    )
}
