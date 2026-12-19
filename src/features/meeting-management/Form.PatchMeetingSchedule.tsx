import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { Portal } from "@/shared/ui/Portal";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";

import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";
import { InputPromiseSchedule } from "@/features/space-form/Input.PromiseSchedule";
import { ButtonSubmitPatchSchedule } from "@/features/meeting-management/Button.SubmitPatchSchedule";

export const FormPatchMeetingSchedule = ({ hideCallback, SetSnackBarText } : { hideCallback : () => void, SetSnackBarText : (txt : string) => void }) => {

    const [ isMount, SetIsMount ] = useState(false);

    const { me } = useMyProfileHook();

    const method = useForm<FORM.SPACE_PATCH_ITEM>({
        defaultValues : {
            spaceName: me?.space.name??"",
            spacePromiseSchedule: me?.meeting.scheduledAt??"",
            meetingName: me?.meeting.name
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
                            언제로 변경할까요?
                        </h2>
                        <form onSubmit={e => e.preventDefault()} className="[&>p:empty]:hidden">
                            <InputPromiseSchedule/>
                            <div className="mt-[20px]">
                                <ButtonSubmitPatchSchedule analyticsLabel="약속 날짜 저장" hideCallback={() => {
                                    SetSnackBarText("약속 일정을 변경했어요!")
                                    SetIsMount(false)
                                } 
                                    }
                                />
                            </div>
                        </form>
                    </article>
                </FormProvider>
            </BackgroundLayer>
        </Portal>
    )    
}
