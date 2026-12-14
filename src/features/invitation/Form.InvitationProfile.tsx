import { useLayoutEffect } from "react";
import { useShallow } from "zustand/shallow";

import { FormProvider, useForm } from "react-hook-form"

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { CarouselSlide, SlideItem } from "@/shared/ui/CarouselSlide";
import { ChapterMyProfile } from "@/features/profile/Chapter.MyProfile";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { useRandomNicknameHook } from "@/entities/nicknames/hooks/useRandomNicknameHook";
import { ButtonSubmitInvitationMyProfile } from "@/features/invitation/Button.SubmitInvitationMyProfile";

export const FormInvitationProfile = () => {

    const { nickname } = useRandomNicknameHook();

    const { spaceInquery } = useSpaceInqueryHook();

    const method = useForm<FORM.SPACE_MY_PROFILE_ITEM>({
        defaultValues : {
            myProfileImg : undefined,
            myNickname : nickname??"",
            myPassword : "",
        }
    });

    const { currentIdx, SetCurrentIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrentIdx : state.SetCurrentIdx
    })));

    useLayoutEffect(() => SetCurrentIdx(0),[]);

    return (
        <FormProvider {...method}>
            <form>
                <CarouselSlide className="min-h-[calc(100dvh-116px)] pb-[16px]" slideIdx={currentIdx}>
                    <SlideItem>
                        <ChapterMyProfile spaceName={spaceInquery?.meeting.name}/>
                    </SlideItem>
                </CarouselSlide>
                <div className="h-[68px]">
                    <ButtonSubmitInvitationMyProfile/>
                </div>
            </form>
        </FormProvider>
    )
}
