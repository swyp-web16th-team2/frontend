import { useEffect, useState } from "react"

import { Link, useLocation, useParams } from "react-router-dom"

import { Button } from "@/shared/ui/Button"
import { usePopupLetterSharedHook } from "@/entities/space/hooks/usePopupLetterSharedHook";

export const BtnLetterShare = () => {

    const { roomId, userId } = useParams();

    const [ isPopup, SetIsPopup ] = useState(false);

    const [ isShared, SetIsShared ] = useState(false);

    const location = useLocation();

    const isLoop = location.pathname.includes("loop");

    const nextUrl = isLoop ? `loop/${roomId}/mytaste` : `${roomId}/mytaste`;

    const { popupElement, Connect, Disconnect, OnClickKakaoShareCallback, SnackbarElement } = usePopupLetterSharedHook({
        successCallback : () => SetIsShared(true),
        popupHideCallback : () => SetIsPopup(false),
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
                    <Button onClick={OnClickKakaoShareCallback} className="text-text-brand bg-brand50">초대장 공유하기</Button> 
                    <Button as={Link} to={`/space/create/${userId}/${nextUrl}`} className="text-text-on-brand bg-brand600">다음</Button>
                </div>
                :
                <Button onClick={OnClickShareCallback} type="button" className="relative w-full bg-brand600 text-white">초대장 공유하기</Button>
            }
            {isPopup && popupElement}
            <SnackbarElement/>
        </>
    )
}