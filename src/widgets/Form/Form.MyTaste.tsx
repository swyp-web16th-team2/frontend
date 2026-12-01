import { useLayoutEffect } from "react";
// import { useParams } from "react-router-dom";

import { FormProvider, useForm } from "react-hook-form"

import { useShallow } from "zustand/shallow";

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { CarouselSlide, SlideItem } from "@/shared/ui/CarouselSlide";

// import { ChapterMyProfile } from "./chapter/Chapter.MyProfile";
// import { ChapterSpaceInfo } from "./chapter/Chapter.SpaceInfo";
import { ChapterMyStartingPoint } from "./chapter/Chapter.MyStartingPoint";
import { ChapterMyTaste } from "./chapter/Chapter.MyTaste";

export const FormSpaceMyTaste = () => {

    // const { roomId, userId } = useParams();

    const method = useForm<SPACE_MY_PROFILE_ITEM & SPACE_INFO_ITEM & SPACE_TASTE_COLLECTION & SPACE_STARTING_POINT_ITEM>({
        defaultValues : {
            myNickname : "모임장",
            myPassword : "1234",
            spaceName : "모임명",
            spacePromiseSchedule : new Date().toISOString(),
            spaceExpectMembers : 2,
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
                <CarouselSlide slideIdx={currentIdx}>
                    <>
                    <SlideItem>
                        {/* <ChapterMyProfile isEdit={false}/> */}
                    </SlideItem>
                    <SlideItem>
                        {/* <ChapterSpaceInfo isEdit={false} /> */}
                    </SlideItem>
                    <SlideItem>
                        <ChapterMyStartingPoint />
                    </SlideItem>
                    <SlideItem>
                        <ChapterMyTaste/>
                    </SlideItem>
                    </>
                </CarouselSlide>
            </form>
        </FormProvider>
    )
}