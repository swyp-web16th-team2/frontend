import { useLayoutEffect } from "react";

import { FormProvider, useForm } from "react-hook-form"

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { ChapterSpaceInfo } from "@/features/space-form/Chapter.SpaceInfo";
import { BtnLoopSubmitSpaceInfo } from "@/features/space-form/Button.LoopSubmitSpaceInfo";

export const FormLoopCreateSpace = () => {

    const method = useForm<FORM.SPACE_INFO_ITEM>({
        defaultValues : {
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
                <div className="min-h-[calc(100dvh-132px)] pt-[20px]">
                    <ChapterSpaceInfo/>
                </div>
                <div className="w-full h-[68px] mt-[16px]">
                    <BtnLoopSubmitSpaceInfo />
                </div>
            </form>
        </FormProvider>
    )
}