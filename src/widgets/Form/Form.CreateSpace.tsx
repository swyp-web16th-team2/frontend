import { useLayoutEffect } from "react";
import { useShallow } from "zustand/shallow";

import { FormProvider, useForm } from "react-hook-form"

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { CarouselSlide, SlideItem } from "@/shared/ui/CarouselSlide";

import { ChapterMyProfile } from "./chapter/Chapter.MyProfile";
import { ChapterSpaceInfo } from "./chapter/Chapter.SpaceInfo";
import { BtnSubmitMyProfile } from "@/features/Button/Button.SubmitMyProfile";
import { BtnSubmitSpaceInfo } from "@/features/Button/Button.SubmitSpaceInfo";

export const FormCreateSpace = () => {
    const method = useForm<SPACE_MY_PROFILE_ITEM & SPACE_INFO_ITEM>({
        defaultValues : {
            myNickname : "먹짱등짱",
            myPassword : "1234",
            spaceName : "돼지꿀꿀모여라",
            spacePromiseSchedule : new Date("2027-01-02 10:00").toISOString(),
            spaceExpectMembers : 3,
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