import { Button } from "@/shared/ui/Button";

import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { Alert } from "@/shared/ui/Alert";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormContext } from "react-hook-form";
import { useSetTasteMutation } from "@/entities/space/my-input/hooks/useSetTasteMutation";

export const BtnSubmitMyTaste = () => {

    const navigation = useNavigate();

    const [ isComplete, SetIsComplete ] = useState(false);

    const { getValues } = useFormContext<SPACE_TASTE_COLLECTION & SPACE_STARTING_POINT_ITEM>();

    const { tasteCollectionLength } = useSpaceFormValidataHook();

    const { SetTastes } = useSetTasteMutation();

    const location = useLocation();

    // const { getValues } = useFormContext<SPACE_STARTING_POINT_ITEM & SPACE_TASTE_COLLECTION>();

    /** 이렇게 할게요 버튼 이벤트 */
    function OnClickSubmitCallback() {
        SetIsComplete(true)
    }

    /** 저장하기 버튼 이벤트 */
    async function OnClickSetMyTaste() {
        const { startingPoint, tasteCollections, recommendPlace } = getValues();

        const data= {
            startingPoint : {
                name : startingPoint.name,
                address : startingPoint.address,
                latitude : startingPoint.latitude,
                longitude : startingPoint.longitude
            },
            tastes : tasteCollections,
            proposedPlace : recommendPlace??null
        }

        await SetTastes(data);
        
        navigation(`${location.pathname}/saved`);
    }

    return (
        <>
            
            <Button onClick={OnClickSubmitCallback} type="button" disabled={tasteCollectionLength ? tasteCollectionLength < 3 : true} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>이렇게 할게요</Button>   

            {
                isComplete &&
                <BackgroundLayer>
                    <Alert 
                        title="입력한 취향을 저장할까요?" 
                        contents={`다른 멤버들의 오늘의 취향과 함께 분석해\n만나기 좋은 장소를 추천해 드릴게요!`} 
                        cancelBtnText="수정하기" 
                        submitBtnText="저장하기"
                        cancenCallback={() => SetIsComplete(false)}
                        submitCallback={OnClickSetMyTaste}
                    />
                </BackgroundLayer>
            }

        </>
    )
}