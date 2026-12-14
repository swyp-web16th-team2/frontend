import { useLayoutEffect } from "react";
// import { useParams } from "react-router-dom";

import { FormProvider, useForm } from "react-hook-form"

import { useShallow } from "zustand/shallow";

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { CarouselSlide, SlideItem } from "@/shared/ui/CarouselSlide";

import { ChapterMyStartingPoint } from "@/features/starting-point/Chapter.MyStartingPoint";
import { ChapterMyTaste } from "@/features/taste-input/Chapter.MyTaste";
import { BtnSubmitStartingPoint } from "@/features/starting-point/Button.SubmitMyStartingPoint";
import { BtnSubmitMyTaste } from "@/features/taste-input/Button.SubmitMyTaste";
// import { useSpaceInqueryHook } from "@/entities/space/(get)/hooks/useSpaceInqueryHook";

export const FormLoopSpaceMyTaste = () => {

    // const { roomId, userId } = useParams();

    // const { spaceInfo } = useSpaceInqueryHook();

    const method = useForm<FORM.SPACE_INFO_ITEM & FORM.SPACE_TASTE_COLLECTION & FORM.SPACE_STARTING_POINT_ITEM>({
        defaultValues : {
            // myNickname : "모임장",
            // myPassword : "1234",
            spaceName : "",
            tasteCollections : [],
            // startingPoint : "",
            inputStartingPoint : "",
            inputRecommendPlace : ""
        }
    });

    const { currentIdx, SetCurrentIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrentIdx : state.SetCurrentIdx
    })));

    useLayoutEffect(() => SetCurrentIdx(1),[]);

    return (
        <FormProvider {...method}>
            <form>
                <CarouselSlide className="min-h-[calc(100dvh-116px)]" slideIdx={currentIdx}>
                    <>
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
                    { currentIdx === 1 && <BtnSubmitStartingPoint isInvitation={true}/> }
                    { currentIdx === 2 && <BtnSubmitMyTaste/> }
                </div>
            </form>
            {/* <div id="portal-snackbar"></div> */}
        </FormProvider>
    )
}
