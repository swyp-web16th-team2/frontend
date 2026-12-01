import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"

// import { useFormContext } from "react-hook-form"

import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook"

import { Button } from "@/shared/ui/Button"
import { Alert } from "@/shared/ui/Alert"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer"
import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore"

interface BTN_SUBMIT_SPACE_INFO {
    isEdit : boolean
}

export const BtnSubmitSpaceInfo = ({ isEdit } : BTN_SUBMIT_SPACE_INFO) => {

    // const { getValues } = useFormContext<SPACE_MY_PROFILE_ITEM & SPACE_INFO_ITEM>();

    const [ isComplete, SetIsComplete ] = useState(false);

    const navigation = useNavigate();

    const location = useLocation();

    const SetCurrentIdx = useSpaceFormPaginationStore(state => state.SetCurrentIdx);

    const { isNextSpaceInfo } = useSpaceFormValidataHook();

    function OnClickSubmitCallback() {

        if(isEdit) {
            if(isNextSpaceInfo) SetIsComplete(true);
        }
        else {
            SetCurrentIdx(2)
        }
    }

    function OnClickAlertSubmitCallback() {
        // const { myNickname, myPassword, spaceName, spacePromiseSchedule } = getValues();

        // const profile = {
        //     id : `profile-${mockup.profiles.length}`,
        //     nickname : myNickname,
        //     password : myPassword,
        // }

        // const space = {
        //     id : `space-${mockup.profiles.length}`,
        //     title : spaceName,
        //     schedule : spacePromiseSchedule,
        //     members : [ profile.id ]
        // }

        // mockup.profiles.push(profile);
        // mockup.spaces.push(space);

        // console.log(`${location.pathname}/space-1/profile-1/complete`)
        navigation(`${location.pathname}/complete/space-1/profile-1`)
    }

    return (
        <>
        {
            <Button onClick={OnClickSubmitCallback} type="button" disabled={!isNextSpaceInfo} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>{isEdit ? "모임 만들기" : "다음"}</Button>  
        }


            {
                isComplete && 
                <BackgroundLayer>
                    <Alert
                        title="이 모임을 만들까요?"
                        contents="장소 추천은 최대 1개까지 가능하며, 추천한 장소는 투표 후보로 함께 보여요!"
                        cancenCallback={() => SetIsComplete(false)}
                        submitCallback={OnClickAlertSubmitCallback}
                        submitBtnText="모임 만들기"
                        cancelBtnText="취소"
                    />
                </BackgroundLayer>
            } 
        </>
    )
}