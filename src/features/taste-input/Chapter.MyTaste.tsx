import { useEffect, useState } from "react";

import { BtnRecommendPlace } from "@/features/place-search/Button.RecommendPlace";
import { ListTasteCollection } from "@/features/taste-input/List.TasteCollection";
import { BtnClearRecommendReplace } from "@/features/place-search/Button.ClearRecommendReplace";

import { SvgCircleCheckedBrandDefault } from "@/shared/icon/svg.circle.checked";
import { SnackBar } from "@/shared/ui/SnackBar";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { lazyWithSpinner } from "@/shared/ui/lazyWithSpinner"

const ListRecommandPlaceSearch = lazyWithSpinner(() => import("@/features/place-search/List.RecommandPlaceSearch").then(module => module.ListRecommandPlaceSearch))

export const ChapterMyTaste = () => {

    const [ isSnackBar, SetIsSnackBar ] = useState(false);

    const { spaceInquery } = useSpaceInqueryHook();

    const { tasteCollectionLength, isRecommendPlace } = useSpaceFormValidataHook();

    const recommendPlaceId = isRecommendPlace?.externalPlaceId;

    useEffect(() => {

        if(recommendPlaceId === undefined) {
            if(isSnackBar) SetIsSnackBar(false);

            return
        }

        SetIsSnackBar(true);
        const timer = setTimeout(() => {
            SetIsSnackBar(false);
            clearTimeout(timer)
        },2000);

    },[recommendPlaceId])

    return (
        <section className="flex flex-col w-full h-full">
            <h2 className="text-title-b">
                <span className="block mb-[4px] text-text-secondary text-body">{spaceInquery?.spaceName??""}</span>
                마지막으로 이번 약속에<br/>
                내 취향 한 스푼 담아볼까요?
            </h2>
            <article className="my-[32px]">
                <h2 className="flex justify-between items-center">
                    <span className="relative text-text-primary text-section after:content-['*'] after:absolute after:top-[-6px] after:right-[-14px] after:text-brand600">오늘의 취향</span>
                    <span className="text-text-secondary text-label">{tasteCollectionLength??0}/3</span>
                </h2>
                <ListTasteCollection/>
            </article>
            <article>
                <h2 className="flex justify-between items-center text-text-primary text-section">
                    함께 방문하고 싶은 장소
                    <span className="text-text-secondary text-label">{isRecommendPlace ? 1 : 0}/1</span>
                </h2>
                {
                    isRecommendPlace ?
                    <div className="flex justify-between items-center h-[75px] mt-[20px] mb-[140px] px-[16px] border border-border-default rounded-[12px]">
                        <dl className="text-left">
                            <dt className="text-primary text-body">{isRecommendPlace.name}</dt>
                            <dd className="mt-[4px] text-text-secondary text-label">{isRecommendPlace.district} {isRecommendPlace.subwayLine? ` | ${isRecommendPlace.subwayLine}` : ""}</dd>
                        </dl>
                        <BtnClearRecommendReplace/>
                    </div>
                    : 
                    <>
                        <BtnRecommendPlace>
                            <ListRecommandPlaceSearch/>
                        </BtnRecommendPlace>
                        <ul className="h-[42px] mt-[12px] mb-[30px] text-text-secondary text-label [&>li]:relative [&>li]:pl-[19px] [&>li]:break-keep [&>li:before]:content-[''] [&>li:before]:absolute [&>li:before]:top-[8px] [&>li:before]:left-[9px] [&>li:before]:inline-block [&>li:before]:size-[3px] [&>li:before]:bg-text-secondary [&>li:before]:rounded-full">
                            <li>지하철역, 장소 또는 시/도 지역으로 추천할 수 있어요.</li>
                            <li>추천한 장소는 투표 후보로 함께 보여요.</li>
                        </ul>                    
                    </>
                }
            </article>
            {
                isSnackBar &&
                <SnackBar icon={<SvgCircleCheckedBrandDefault/>} className="fixed bottom-[78px]" contents="추천 장소를 추가했어요!"/>
            }
            <div id="replace-search-portal" className="w-full"></div>
        </section>
    )
}
