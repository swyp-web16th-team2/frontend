
import { useLayoutEffect } from "react";
import { useSearchParams } from "react-router-dom";

import { FormProvider, useForm } from "react-hook-form"

import { useShallow } from "zustand/shallow";

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { CarouselSlide, SlideItem } from "@/shared/ui/CarouselSlide";

import { ChapterMyStartingPoint } from "@/features/starting-point/Chapter.MyStartingPoint";
import { ChapterMyTaste } from "@/features/taste-input/Chapter.MyTaste";
import { BtnSubmitStartingPoint } from "@/features/starting-point/Button.SubmitMyStartingPoint";
import { BtnSubmitMyTaste } from "@/features/taste-input/Button.SubmitMyTaste";

export const FormSpaceMyTaste = () => {

    const [ params ] = useSearchParams();

    const isLoop = params.get("isLoop");


    const method = useForm<FORM.SPACE_INFO_ITEM & FORM.SPACE_TASTE_COLLECTION & FORM.SPACE_STARTING_POINT_ITEM>({
        defaultValues : {
            startingPoint : undefined,
            tasteCollections : [],
            inputStartingPoint : "",
            inputRecommendPlace : "",
            selectedRecommandPlace : undefined,
            recommendPlace : undefined
        }
    });

    const { currentIdx, SetCurrentIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrentIdx : state.SetCurrentIdx
    })));

    
    useLayoutEffect(() => SetCurrentIdx(isLoop ? 1 : 2),[]);

    return (
        <FormProvider {...method}>
            <form>
                <CarouselSlide className="min-h-[calc(100dvh-116px)]" slideIdx={currentIdx}>
                    <>
                        { !isLoop && <SlideItem></SlideItem> }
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
                    { currentIdx === (isLoop ? 1 : 2) && <BtnSubmitStartingPoint isInvitation={!!isLoop}/> }
                    { currentIdx === (isLoop ? 2 : 3) && <BtnSubmitMyTaste/> }
                </div>
            </form>
            {/* <div id="portal-snackbar"></div> */}
        </FormProvider>
    )
}