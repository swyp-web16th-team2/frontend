import { useEffect, useLayoutEffect } from "react";
import { useShallow } from "zustand/shallow";

import { FormProvider, useForm } from "react-hook-form"

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { CarouselSlide, SlideItem } from "@/shared/ui/CarouselSlide";

import { ChapterMyProfile } from "@/features/profile/Chapter.MyProfile";
import { ChapterSpaceInfo } from "@/features/space-form/Chapter.SpaceInfo";
import { BtnSubmitMyProfile } from "@/features/profile/Button.SubmitMyProfile";
import { BtnSubmitSpaceInfo } from "@/features/space-form/Button.SubmitSpaceInfo";
import { useRandomNicknameHook } from "@/entities/nicknames/hooks/useRandomNicknameHook";

export const FormCreateSpace = () => {

    const { nickname } = useRandomNicknameHook();

    const method = useForm<FORM.SPACE_MY_PROFILE_ITEM & FORM.SPACE_INFO_ITEM>({
        defaultValues : {
            myNickname : nickname??"",
            myPassword : "",
            spaceName : "",
            spacePromiseSchedule : "",
            spaceExpectMembers : 2,
        }
    });

    useEffect(() => {
        if (nickname && !method.getValues("myNickname")) {
            method.setValue("myNickname", nickname);
        }
    }, [nickname, method]);

    const { currentIdx, SetCurrentIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrentIdx : state.SetCurrentIdx
    })));

    useLayoutEffect(() => SetCurrentIdx(0),[]);

    return (
        <FormProvider {...method}>
            <form>
                <CarouselSlide className="min-h-[calc(100dvh-132px)]" slideIdx={currentIdx}>
                    <>
                        <SlideItem>
                            <ChapterMyProfile/>
                        </SlideItem>
                        <SlideItem>
                            <ChapterSpaceInfo/>
                        </SlideItem>
                    </>
                </CarouselSlide>
                <div className="w-full h-[68px] mt-[16px]">
                    { currentIdx === 0 && <BtnSubmitMyProfile/> }
                    { currentIdx === 1 && <BtnSubmitSpaceInfo /> }
                </div>
            </form>
        </FormProvider>
    )
}
