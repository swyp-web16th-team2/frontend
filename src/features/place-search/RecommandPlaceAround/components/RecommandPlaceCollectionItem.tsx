import { useState } from "react";

import { Portal } from "@/shared/ui/Portal";


import { CardTitle } from "@/entities/voting/ui/Card.Title";
import { CardInfo } from "@/entities/voting/ui/Card.Info/Card.Info";
import { lazyWithSpinner } from "@/shared/ui/lazyWithSpinner"

const RecommandPlaceAroundMap = lazyWithSpinner(() => import("@/entities/places/components/RecommandPlaceAroundMap").then(module => module.RecommandPlaceAroundMap))

interface RECOMMAND_PLACE_COLLECTION_ITEM {
    item : ITEM.CANDIDATES   
}

export const RecommandPlaceCollectionItem = ({ item } : RECOMMAND_PLACE_COLLECTION_ITEM) => {

    const [ isDetail, SetIsDetail ] = useState(false);

    return (
        <>
            <div className='h-[40px] mb-[18px]'>
                <CardTitle sourceType={item.sourceType} proposerNicknames={item.proposerNicknames} aiCategory={item.aiCategory} />
            </div>
            <div className="flex w-full flex-1 flex-col w-[254px]">
                <CardInfo item={item} />
                <button data-ga-button="주변 둘러보기" onClick={() => SetIsDetail(true)} className="w-full h-[64px] leading-[64px] text-brand600 text-body bg-bg-surface rounded-[16px]">
                    주변 둘러보기
                </button>
            </div>
            {
                isDetail &&
                <Portal portalId="recommad-replace-collection-detail">
                    <RecommandPlaceAroundMap hideCallback={() => SetIsDetail(false)} place={item.name} x={item.longitude} y={item.latitude} />
                </Portal>
            }

        </>
    )
}
