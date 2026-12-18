import { useState } from "react";

import { SvgCafe } from "@/shared/icon/svg.cafe";
import { SvgFood } from "@/shared/icon/svg.food";
import { SvgSmile } from "@/shared/icon/svg.smile";

import { Button } from "@/shared/ui/Button"

import { useSearchPlaceAroundHook } from "@/entities/places/hooks/useSearchPlaceAroundHook";
import { useSpaceHomeHook } from "@/entities/space/hooks/useSpaceHomeHook"

import { PLACE_CATEGORY_LABELS } from "@/entities/places/util/constants";
import { Portal } from "@/shared/ui/Portal";
import { lazyWithSpinner } from "@/shared/ui/lazyWithSpinner"

const RecommandPlaceAroundMap = lazyWithSpinner(() => import("@/entities/places/components/RecommandPlaceAroundMap").then(module => module.RecommandPlaceAroundMap))

export const SectionPlaceAround = () => {

    const [ isDetail, SetIsDetail ] = useState(false);

    const { roomInfo } = useSpaceHomeHook();

    const { data } = useSearchPlaceAroundHook(roomInfo?.meetingName as string, "ALL", roomInfo?.confirmedPlace?.longitude as number, roomInfo?.confirmedPlace?.latitude as number);

    return (
        <>
            <section>
                <h2 className="text-sub-title">
                    주변에 이런 곳도 있어요!
                    <span className="block mt-[4px] text-text-secondary text-body">우선 거리가 가까운 곳부터 추천할게요</span>
                </h2>
                <article className="mt-[24px]">
                    <h2 className="sr-only">주변 추천 장소</h2>
                    <ul className="space-y-[16px]">
                        {
                            data?.items?.slice(0,3).map(el => {
                                return <li key={`모임홈-주변장소-${el.name}-${el.category}`} className="flex items-center gap-[16px]">
                                    <div className="flex justify-center items-center size-[48px] bg-bg-canvas border border-border-default rounded-[8px]">
                                        { el.category === "CAFE" && <SvgCafe/> }
                                        { el.category === "FOOD" && <SvgFood/> }
                                        { el.category === "PLAY" && <SvgSmile/> }
                                    </div>
                                    <dl>
                                        <dt className="text-body">{el.name}</dt>
                                        <dd className="text-text-secondary text-label">{PLACE_CATEGORY_LABELS[el.category]} · 도보 {el.walkMinutes}분</dd>
                                    </dl>
                                </li>
                            })
                        }
                    </ul>
                </article>
                <Button data-ga-button="주변 추천 장소 더보기" onClick={() => SetIsDetail(true)} className="w-full mt-[24px] border-border-default">주변 추천 장소 더보기</Button>
            </section>

            {
                isDetail && 
                <Portal portalId="recommad-replace-collection-detail">
                    <div className="absolute top-0 left-0 w-full h-full">
                        <RecommandPlaceAroundMap place={roomInfo?.confirmedPlace?.name as string} x={roomInfo?.confirmedPlace?.longitude as number} y={roomInfo?.confirmedPlace?.latitude as number} hideCallback={() => SetIsDetail(false)} />
                    </div>
                </Portal>
            }
        </>
    )
}
