import { useState } from "react";
import { HTTPError } from "ky";

import { Button } from "@/shared/ui/Button";

import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { getMeetingEntryPath } from "@/entities/space/lib/getMeetingEntryPath";
import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { Alert } from "@/shared/ui/Alert";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";

import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useFormContext, useFormState } from "react-hook-form";
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";
import { API_PUT_TASTES } from "@/entities/taste/api/api.put.tastes";

export const BtnSubmitMyTaste = () => {

    const navigation = useNavigate();

    const [ isComplete, SetIsComplete ] = useState(false);

    const { roomId } = useParams();

    const { me } = useMyProfileHook();

    const { RefetchSpaceImnquery } = useSpaceInqueryHook();

    const { handleSubmit,getValues, control } = useFormContext<FORM.SPACE_TASTE_COLLECTION & FORM.SPACE_STARTING_POINT_ITEM>();

    const { isSubmitting } = useFormState({control})

    const { tasteCollectionLength } = useSpaceFormValidataHook();

    const location = useLocation();

    // const { getValues } = useFormContext<SPACE_STARTING_POINT_ITEM & SPACE_TASTE_COLLECTION>();

    /** 이렇게 할게요 버튼 이벤트 */
    function OnClickSubmitCallback() {
        SetIsComplete(true)
    }

    /** 저장하기 버튼 이벤트 */
    async function OnClickSetMyTaste() {
        try {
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

            await API_PUT_TASTES(roomId as string, data)
            
            navigation(`${location.pathname}/saved`);
        }
        catch(err) {
            console.log("err",err)
            if (err instanceof HTTPError && err.data?.code === "MEETING_INPUT_CLOSED") {
                SetIsComplete(false);
                const { data: latestSpace } = await RefetchSpaceImnquery();
                if (latestSpace?.meeting && roomId) {
                    navigation(getMeetingEntryPath(roomId, latestSpace.meeting, me?.profile.isHost ?? false));
                }
            }
        }
    }

    return (
        <>
            
            <Button onClick={OnClickSubmitCallback} type="button" disabled={tasteCollectionLength ? tasteCollectionLength < 1 : true} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>이렇게 할게요</Button>   

            {
                isComplete &&
                <BackgroundLayer>
                    <Alert 
                        title="입력한 취향을 저장할까요?" 
                        contents={`다른 멤버들의 오늘의 취향과 함께 분석해\n만나기 좋은 장소를 추천해 드릴게요!`} 
                        cancelBtnText="수정하기" 
                        submitBtnText={isSubmitting ? <LoadingSpinner className="size-[20px]"/> :"저장하기"}
                        cancenCallback={() => SetIsComplete(false)}
                        submitCallback={handleSubmit(OnClickSetMyTaste)}
                    />
                </BackgroundLayer>
            }

        </>
    )
}