import { useLayoutEffect } from "react";

import { FormProvider, useForm } from "react-hook-form"

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { ChapterSpaceInfo } from "./chapter/Chapter.SpaceInfo";
// import { useMeHook } from "@/entities/auth/hooks/useMeHook";
import { BtnLoopSubmitSpaceInfo } from "@/features/Button/Button.LoopSubmitSpaceInfo";

export const FormLoopCreateSpace = () => {

    // const { me } = useMeHook();

    const method = useForm<FORM.SPACE_MY_PROFILE_ITEM & FORM.SPACE_INFO_ITEM>({
        defaultValues : {
            myNickname : "s",
            myPassword : "",
            spaceName : "",
            spacePromiseSchedule : "",
            spaceExpectMembers : 2,
        }
    });

    const SetCurrentIdx = useSpaceFormPaginationStore(state => state.SetCurrentIdx);

    useLayoutEffect(() => SetCurrentIdx(0),[]);

    return (
        <FormProvider {...method}>
            <form>
                <div className="min-h-[calc(100dvh-132px)]">
                    <ChapterSpaceInfo/>
                </div>
                <div className="w-full h-[68px] mt-[16px]">
                    <BtnLoopSubmitSpaceInfo />
                </div>
            </form>
        </FormProvider>
    )
}