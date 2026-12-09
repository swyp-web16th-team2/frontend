import { useState } from "react"

import { useFormContext } from "react-hook-form"

import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook"

import { Button } from "@/shared/ui/Button"
import { Alert } from "@/shared/ui/Alert"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer"
import { useSpaceMutation } from "@/entities/space/mutation/useSpaceMutation"
import { useFileUploadMutation } from "@/entities/upload/hooks/useFileUploadMutation"
import { Portal } from "@/shared/ui/Portal"
import { LoadingView } from "@/shared/ui/LoadingView"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"
// import { useIndexedDBHook } from "@/entities/space/hooks/useIndexedDBHook"

export const BtnSubmitSpaceInfo = () => {

    const { getValues } = useFormContext<FORM.SPACE_MY_PROFILE_ITEM & FORM.SPACE_INFO_ITEM>();

    const [ isAlert, SetIsAlert ] = useState(false);

    const [ isLoadingView, SetIsLoadingView ] = useState(false);

    const { isNextSpaceInfo } = useSpaceFormValidataHook();

    const { UploadProfileImg } = useFileUploadMutation();

    const { CreateSpace } = useSpaceMutation();

    const { navigation, pathname } = useNavigateHook();

    // const { AddSpaceHistory } = useIndexedDBHook();

    function OnClickSubmitCallback() {
        if(isNextSpaceInfo) SetIsAlert(true);
    }

    async function OnClickAlertSubmitCallback() {

        try {
            SetIsAlert(false);
            SetIsLoadingView(true);

            const { spaceName, spaceExpectMembers, spacePromiseSchedule, myNickname, myPassword, myProfileImg } = getValues();

            const profileImg = myProfileImg ? await UploadProfileImg(myProfileImg as FormData) : null

            const data : PARAMS.API_POST_SPACE_CREATE = {
                spaceName,
                scheduledAt : spacePromiseSchedule,
                expectedMembers : spaceExpectMembers,
                host : {
                    nickname : myNickname,
                    pin : myPassword,
                    photoUrl : profileImg??null,
                }
            }

            const newSpace = await CreateSpace(data);

            // await AddSpaceHistory(newSpace);

            navigation(`${pathname}/${newSpace?.spaceId}/complete`);
        }
        catch(err) {
            SetIsLoadingView(false);
            console.log("BtnSubmitSpaceInfo submit error",err)
            alert("알수 없는 에러")
        }
    }

    return (
        <>
        {
            <Button onClick={OnClickSubmitCallback} type="button" disabled={!isNextSpaceInfo} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>모임 만들기</Button>
        }

        {
            isAlert &&
            <BackgroundLayer>
                <Alert
                    title="이 약속을 만들까요?"
                    contents="장소 추천은 최대 1개까지 가능하며, 추천한 장소는 투표 후보로 함께 보여요!"
                    cancenCallback={() => SetIsAlert(false)}
                    submitCallback={OnClickAlertSubmitCallback}
                    submitBtnText="모임 만들기"
                    cancelBtnText="취소"
                />
            </BackgroundLayer>
        }

        {
            isLoadingView &&
            <Portal>
                <LoadingView title="새 초대장을 만들고 있어요" />
            </Portal>
        }
        </>
    )
}
