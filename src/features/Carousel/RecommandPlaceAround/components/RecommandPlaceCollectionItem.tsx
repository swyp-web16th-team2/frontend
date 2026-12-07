import { useState } from "react";

import { SvgSiren } from "@/shared/icon/svg.siren";
import { SvgSparkle } from "@/shared/icon/svg.sparkle";
import { Badge } from "@/shared/ui/Badge";
import { Portal } from "@/shared/ui/Portal";

import { RecommandPlaceAroundMap } from "./RecommandPlaceAroundMap";

interface RECOMMAND_PLACE_COLLECTION_ITEM {
    item : RECOMMAND_PLACE_ITEM   
}

/** 지하철 노선 컬러 */
const lineColor : { [key : number] : string } = {
    "1" : "#263c96",
    "2" : "#3cb44a",
    "3" : "#ef7c00",
    "4" : "#299ad6",
    "5" : "#8936e0",
    "6" : "#ad4a00",
    "7" : "#697215",
    "8" : "#e6186c",
    "9" : "#cba334"
}

export const RecommandPlaceCollectionItem = ({ item } : RECOMMAND_PLACE_COLLECTION_ITEM) => {

    const [ isDetail, SetIsDetail ] = useState(false);

    return (
        <>
            <div className='h-[40px] mb-[18px]'>
                {
                    item.notice && 
                    <p className="relative inline-flex items-center gap-[4px] p-[8px_16px] text-brand600 text-body bg-bg-surface rounded-[12px] after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block  after:border-bg-surface after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent
                    ">
                        { item.noticeType === "member-pick" && <SvgSiren/> }
                        { item.noticeType === "center-pick" && <SvgSparkle/> }
                        {item.notice}
                    </p>
                }
            </div>
            <div className="flex w-full flex-1 flex-col px-[12px] pt-[32px] bg-bg-surface rounded-[16px]">
                <dl className="mb-[24px] [&>dd]:text-gray600 [&>dd]:text-body">
                    <dt className="text-title-m">{item.place}</dt>
                    <dd className="mt-[4px]">{item.address}</dd>
                    <dd className="my-[24px]">
                        <Badge contents={item.subwayLine} className={`inline-block bg-[${lineColor[item.subwayLine] }]`} />
                    </dd>
                    <dd className="break-keep">
                        {item.comment}
                    </dd>
                </dl>
                <button onClick={() => SetIsDetail(true)} className="w-full h-[64px] leading-[64px] mt-auto text-brand600 text-body border-dotted border-t border-t-[2px] border-t-border-default">
                    주변 둘러보기
                </button>
            </div>
            {
                isDetail &&
                <Portal portalId="recommad-replace-collection-detail">
                    <RecommandPlaceAroundMap hideCallback={() => SetIsDetail(false)} place={item.place} x={item.placeX} y={item.placeY} />
                </Portal>
            }

        </>
    )
}
