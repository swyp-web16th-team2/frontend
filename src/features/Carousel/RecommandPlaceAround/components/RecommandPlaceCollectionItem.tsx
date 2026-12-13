import { useState } from "react";

import { Portal } from "@/shared/ui/Portal";

import { RecommandPlaceAroundMap } from "../../../../entities/places/components/RecommandPlaceAroundMap";

import { CardTitle } from "@/entities/voting/ui/Card.Title";
import { CardInfo } from "@/entities/voting/ui/Card.Info/Card.Info";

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
            <div className="flex w-full flex-1 flex-col h-[302px] px-[12px] pt-[32px] bg-bg-surface rounded-[16px]">
                <CardInfo item={item} />
                <button onClick={() => SetIsDetail(true)} className="w-full h-[64px] leading-[64px] mt-auto text-brand600 text-body border-dotted border-t border-t-[2px] border-t-border-default">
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
