import { useLayoutEffect } from "react";
// import { useParams } from "react-router-dom";

import { FormProvider, useForm } from "react-hook-form"

import { useShallow } from "zustand/shallow";

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { CarouselSlide, SlideItem } from "@/shared/ui/CarouselSlide";

import { ChapterMyStartingPoint } from "./chapter/Chapter.MyStartingPoint";
import { ChapterMyTaste } from "./chapter/Chapter.MyTaste";
import { BtnSubmitStartingPoint } from "@/features/Button/Button.SubmitMyStartingPoint";
import { BtnSubmitMyTaste } from "@/features/Button/Button.SubmitMyTaste";
import { useSpaceInfoHook } from "@/entities/space/hooks/useSpaceInfoHook";

export const FormSpaceMyTaste = () => {

    // const { roomId, userId } = useParams();

    const { spaceInfo } = useSpaceInfoHook();

    const method = useForm<SPACE_INFO_ITEM & SPACE_TASTE_COLLECTION & SPACE_STARTING_POINT_ITEM>({
        defaultValues : {
            // myNickname : "모임장",
            // myPassword : "1234",
            spaceName : spaceInfo?.spaceName??"",
            spacePromiseSchedule : spaceInfo?.spaceSchedule??"",
            spaceExpectMembers : spaceInfo?.member??0,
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

    useLayoutEffect(() => SetCurrentIdx(2),[]);

    return (
        <FormProvider {...method}>
            <form>
                <CarouselSlide className="min-h-[calc(100dvh-116px)]" slideIdx={currentIdx}>
                    <>
                        <SlideItem></SlideItem>
                        <SlideItem></SlideItem>
                        <SlideItem>
                            <ChapterMyStartingPoint />
                        </SlideItem>
                        <SlideItem>
                            <ChapterMyTaste/>
                        </SlideItem>
                    </>
                </CarouselSlide>
                <div className="h-[68px]">
                    { currentIdx === 2 && <BtnSubmitStartingPoint/> }
                    { currentIdx === 3 && <BtnSubmitMyTaste/> }
                </div>
            </form>
            <div id="portal-snackbar"></div>
        </FormProvider>
    )
}