import { isAvailableSchedule, scheduleError } from "@/model/model.space"
import { showSubmitError } from "@/shared/util/submitError"
import { useState } from "react"

import { useFormContext } from "react-hook-form"

import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook"

import { Button } from "@/shared/ui/Button"
import { Alert } from "@/shared/ui/Alert"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer"
import { Portal } from "@/shared/ui/Portal"
import { LoadingView } from "@/shared/ui/LoadingView"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"
import { API_POST_SPACE_CREATE } from "@/entities/space/api/api.post.create.space"
import { API_POST_PROFILE_IMG } from "@/entities/upload/api/api.profile.img"
// import { useIndexedDBHook } from "@/entities/space/hooks/useIndexedDBHook"

export const BtnSubmitSpaceInfo = () => {

    const { getValues, setError } = useFormContext<FORM.SPACE_MY_PROFILE_ITEM & FORM.SPACE_INFO_ITEM>();

    const [ isAlert, SetIsAlert ] = useState(false);

    const [ isLoadingView, SetIsLoadingView ] = useState(false);

    const { isNextSpaceInfo } = useSpaceFormValidataHook();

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

            const profileImg = myProfileImg ? await API_POST_PROFILE_IMG(myProfileImg as FormData) : null

            if (!isAvailableSchedule(spacePromiseSchedule)) {
                SetIsLoadingView(false)
                setError("spacePromiseSchedule", { message: scheduleError })
                return
            }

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

            const newSpace = await  API_POST_SPACE_CREATE(data);

            // await AddSpaceHistory(newSpace);

            navigation(`${pathname}/${newSpace?.spaceId}/complete`);
        }
        catch(err) {
            SetIsLoadingView(false);
            showSubmitError(err)
        }
    }

    return (
        <>
        {
            <Button data-ga-button="약속 만들기" onClick={OnClickSubmitCallback} type="button" disabled={!isNextSpaceInfo} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>약속 만들기</Button>
        }

        {
            isAlert &&
            <BackgroundLayer>
                <Alert
                    title="이 약속을 만들까요?"
                    contents="약속을 만들면 함께 하고 싶은 멤버에게 공유할 수 있도록 초대장을 만들어 드릴게요!"
                    cancenCallback={() => SetIsAlert(false)}
                    submitCallback={OnClickAlertSubmitCallback}
                    submitBtnText="약속 만들기"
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
