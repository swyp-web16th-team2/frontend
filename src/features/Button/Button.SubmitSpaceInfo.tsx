import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"

// import { useFormContext } from "react-hook-form"

import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook"

import { Button } from "@/shared/ui/Button"
import { Alert } from "@/shared/ui/Alert"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer"
// import { useProfileMutation } from "@/entities/profile/hooks/useProfileMutation"
// import { useSpaceMutation } from "@/entities/space/hooks/useSpaceMutation"

export const BtnSubmitSpaceInfo = () => {

    // const { CreateProfile } = useProfileMutation();

    // const { CreateSpace } = useSpaceMutation();

    // const { getValues } = useFormContext<SPACE_MY_PROFILE_ITEM & SPACE_INFO_ITEM>();

    const [ isComplete, SetIsComplete ] = useState(false);

    const navigation = useNavigate();

    const location = useLocation();

    const { isNextSpaceInfo } = useSpaceFormValidataHook();

    function OnClickSubmitCallback() {
        if(isNextSpaceInfo) SetIsComplete(true);
    }

    async function OnClickAlertSubmitCallback() {
        
        try {
            // const profileData : PROFILE_ITEM_PARAM = {
            //     ...getValues(),
            //     myRoll : "HOST"
            // }

            // const newProfile = await CreateProfile(profileData) as PROFILE_ITEM;

            // const space : SPACE_ITEM_PARAM = {
            //     ...getValues(),
            //     ownerId : newProfile.id,
            //     members : [newProfile.id]
            // }

            // const newSpace = await CreateSpace(space) as SPACE_ITEM;
            
           navigation(`${location.pathname}/프로필아이디/모임방아이디/complete`); 
        }
        catch(err) {

        }

        // navigation(`${location.pathname}/profile-1/space-1/complete`);
    }

    return (
        <>
        {
            <Button onClick={OnClickSubmitCallback} type="button" disabled={!isNextSpaceInfo} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>모임 만들기</Button>  
        }


            {
                isComplete && 
                <BackgroundLayer>
                    <Alert
                        title="이 약속을 만들까요?"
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