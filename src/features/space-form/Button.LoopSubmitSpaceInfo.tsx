import { isAvailableSchedule, scheduleError } from "@/model/model.space"
import { HTTPError } from "ky";
import { useState } from "react"
import { useParams } from "react-router-dom"

// import { useFormContext } from "react-hook-form"

import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook"

import { Button } from "@/shared/ui/Button"
import { Alert } from "@/shared/ui/Alert"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer"
import { API_POST_CREATE_SPACE_MEETING } from "@/entities/space/api/api.post.create.space.meeting"
import { useFormContext } from "react-hook-form"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook"

export const BtnLoopSubmitSpaceInfo = () => {

    const { getValues, setError } = useFormContext<FORM.SPACE_INFO_ITEM>();

    const { roomId } = useParams();

    const [ isComplete, SetIsComplete ] = useState(false);

    const { navigation } = useNavigateHook();

    const { RefetchSpaceImnquery } = useSpaceInqueryHook();

    const { isNextSpaceInfo } = useSpaceFormValidataHook();

    function OnClickSubmitCallback() {

        if(isNextSpaceInfo) SetIsComplete(true);
    }

    async function OnClickAlertSubmitCallback() {

        const { spaceName, spaceExpectMembers, spacePromiseSchedule } = getValues();

        if (!isAvailableSchedule(spacePromiseSchedule)) {
            SetIsComplete(false)
            setError("spacePromiseSchedule", { message: scheduleError })
            return
        }

        const data : PARAMS.API_POST_CREATE_SPACE_MEETING = {
            meetingName : spaceName,
            scheduledAt : spacePromiseSchedule,
            expectedMembers : spaceExpectMembers
        }

        try {
            const newSpace = await API_POST_CREATE_SPACE_MEETING(roomId as string, data);

            await RefetchSpaceImnquery();

            navigation(`/space/create/${newSpace?.spaceId}/complete?isLoop=true`);
        }
        catch(err) {
            if(err instanceof HTTPError) {
                alert(`${err.data.code}\n\n${err.data.message}`);
            }
        }
    }

    return (
        <>
        {
            <Button data-ga-button="약속 만들기" onClick={OnClickSubmitCallback} type="button" disabled={!isNextSpaceInfo} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>약속 만들기</Button>
        }


            {
                isComplete && 
                <BackgroundLayer>
                    <Alert
                        title="이 약속을 만들까요?"
                        contents="약속을 만들면 함께 하고 싶은 멤버에게 공유할 수 있도록 초대장을 만들어 드릴게요!"
                        cancenCallback={() => SetIsComplete(false)}
                        submitCallback={OnClickAlertSubmitCallback}
                        submitBtnText="약속 만들기"
                        cancelBtnText="취소"
                    />
                </BackgroundLayer>
            } 
        </>
    )
}