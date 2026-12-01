import { useLayoutEffect } from "react";
import { useShallow } from "zustand/shallow";

import { FormProvider, useForm } from "react-hook-form"

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { CarouselSlide, SlideItem } from "@/shared/ui/CarouselSlide";
import { ChapterMyStartingPoint } from "./chapter/Chapter.MyStartingPoint";
import { ChapterMyTaste } from "./chapter/Chapter.MyTaste";
import { ChapterMyProfile } from "./chapter/Chapter.MyProfile";
import { BtnSubmitStartingPoint } from "@/features/Button/Button.SubmitMyStartingPoint";
import { BtnSubmitMyTaste } from "@/features/Button/Button.SubmitMyTaste";
import { BtnSubmitMyProfile } from "@/features/Button/Button.SubmitMyProfile";
import { useSpaceInfoHook } from "@/entities/space/hooks/useSpaceInfoHook";

export const FormInvitationUser = () => {

    const { spaceInfo } = useSpaceInfoHook();

    const method = useForm<SPACE_MY_PROFILE_ITEM & SPACE_TASTE_COLLECTION & SPACE_STARTING_POINT_ITEM & { spaceName : SPACE_INFO_ITEM["spaceName"] }>({
        defaultValues : {
            spaceName : spaceInfo?.spaceName??"",
            myNickname : "",
            myPassword : "",
            tasteCollections : [],
            startingPoint : "",
            inputStartingPoint : "",
            inputRecommendPlace : "",
            recommendPlace : ""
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
                    <>
                        <SlideItem>
                            <ChapterMyProfile spaceName={spaceInfo?.spaceName??""}/>
                        </SlideItem>
                        <SlideItem>
                            <ChapterMyStartingPoint/>
                        </SlideItem>
                        <SlideItem>
                            <ChapterMyTaste/>
                        </SlideItem>
                    </>
                </CarouselSlide>
                <div className="h-[68px]">
                    { currentIdx === 0 && <BtnSubmitMyProfile/> }
                    { currentIdx === 1 && <BtnSubmitStartingPoint isInvitation={true}/> }
                    { currentIdx === 2 && <BtnSubmitMyTaste/> }
                </div>
            </form>
            <div id="portal-snackbar"></div>
        </FormProvider>
    )
}