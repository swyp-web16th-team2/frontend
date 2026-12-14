import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { Portal } from "@/shared/ui/Portal";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";

import { InputProfileImgBox } from "@/features/profile/Input.porifleImgBox";

import { InputNicknamePatch } from "@/features/profile/Input.nickname";
import { ButtonSubmitPatchMyProfile } from "@/features/profile/Button.SubmitPatchMyProfile";
import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";

interface FORM_PATCH_PROFILE {
    hideCallback : () => void,
    SetSnackBarText : (txt : string) => void
}

export const FormPatchProfile = ({ hideCallback, SetSnackBarText } : FORM_PATCH_PROFILE) => {

    const { me } = useMyProfileHook();

    const [ isMount, SetIsMount ] = useState(false);

    const method = useForm<SPACE_MY_PROFILE_PATCH_ITEM>({
        defaultValues : {
            myNickname : me?.profile.nickname??"",
            myProfileImg : me?.profile.photoUrl??undefined
        }
    });
    
    /** 백그라운드 레이어 클릭 이벤트(닉네임 버튼 닫기) */
    function OnClickLayerCallback(e : React.MouseEvent<HTMLDivElement>) {
        if(e.target !== e.currentTarget) return

        SetIsMount(false);
    }

    /** transition 종료시 이벤트 */
    function OnTransitionEndCallback() {
        if(!isMount) hideCallback();
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            SetIsMount(true);

            clearTimeout(timer);
        }, 250);
    },[])

    return (
        <Portal>
            <BackgroundLayer onClick={OnClickLayerCallback}>
                <FormProvider {...method}>
                    <article className={`${isMount && "on"} absolute bottom-0 left-1/2 translate-y-[100%] -translate-1/2 w-[390px] p-[32px_20px_20px] bg-bg-surface rounded-[20px_20px_0_0] duration-200 [&.on]:translate-y-0`} onTransitionEnd={OnTransitionEndCallback}>
                        <h2 className="mb-[20px] text-sub-title">
                            어떤 닉네임으로 변경할까요?
                        </h2>
                        <form onSubmit={e => e.preventDefault()}>
                            <div className="text-center">
                                <InputProfileImgBox photoUrl={me?.profile.photoUrl??""}/>
                            </div>
                            <InputNicknamePatch/>
                            <div className="mt-[20px]">
                                <ButtonSubmitPatchMyProfile hideCallback={() => {
                                    SetSnackBarText("새 닉네임으로 변경했어요!")
                                    SetIsMount(false)
                                }}/>
                            </div>
                        </form>
                    </article>
                </FormProvider>
            </BackgroundLayer>
        </Portal>
    )    
}
