import { useEffect, useState } from "react"

import { Link, useParams, useSearchParams } from "react-router-dom"

import { Button } from "@/shared/ui/Button"
import { usePopupLetterSharedHook } from "@/entities/space/hooks/usePopupLetterSharedHook";

export const BtnLetterShare = () => {

    const { roomId } = useParams();

    const [ params ] = useSearchParams();

    const [ isPopup, SetIsPopup ] = useState(false);

    const [ isShared, SetIsShared ] = useState(false);

    const nextUrl = `${roomId}/mytaste${params.get("isLoop") ? "?isLoop=true" : ""}`;

    const { PopupElement, Connect, Disconnect, OnClickKakaoShareCallback, SnackbarElement, isKakaoSharePreparing } = usePopupLetterSharedHook({
        successCallback : () => SetIsShared(true),
        popupHideCallback : () => SetIsPopup(false),
        isOpen : true,
    });

    /** 초대장 공유하기 버튼 클릭 이벤트 */
    function OnClickShareCallback() { SetIsPopup(true) }

    useEffect(() => {
        Connect(roomId as string);

        return () => Disconnect();
    },[]);
    
    return (
        <>
            {
                isShared ? 
                <div className="relative flex justify-between gap-[8px] mt-auto [&>*]:w-[171px]">
                    <Button onClick={OnClickKakaoShareCallback} disabled={isKakaoSharePreparing} aria-busy={isKakaoSharePreparing} className="text-text-brand bg-brand50 disabled:opacity-40">초대장 공유하기</Button>
                    <Button as={Link} to={`/space/create/${nextUrl}`} className="text-text-on-brand bg-brand600">다음</Button>
                </div>
                :
                <Button onClick={OnClickShareCallback} type="button" className="relative w-full bg-brand600 text-white">초대장 공유하기</Button>
            }
            {isPopup && PopupElement()}
            <SnackbarElement className="absolute bottom-[90px] z-5"/>
        </>
    )
}