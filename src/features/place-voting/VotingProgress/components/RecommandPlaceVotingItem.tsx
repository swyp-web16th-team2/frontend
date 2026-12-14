import { useShallow } from "zustand/shallow";

import { SvgCircleCheckedBrand, SvgCircleCheckedBrandDefault } from "@/shared/icon/svg.circle.checked";

import { useVotingProgressStore } from "@/features/place-voting/useVotingProgressStore";
import { CardTitle } from "@/entities/voting/ui/Card.Title";
import { CardInfo } from "@/entities/voting/ui/Card.Info/Card.Info";

interface RECOMMAND_PLACE_VOTING_ITEM extends LAYOUT_CHILD {
    item : ITEM.CANDIDATES,
    idx : number,
}

export const RecommandPlaceVotingItem = ({ item, idx } : RECOMMAND_PLACE_VOTING_ITEM) => {

    const { SelectedVoting, UnSelectedVoting, isSelectedVoting } = useVotingProgressStore(useShallow(state => ({
        SelectedVoting : state.SelectedVoting,
        UnSelectedVoting : state.UnSelectedVoting,
        isSelectedVoting : state.currentVoting.has(idx)
    })));

    function OnClickToggleSelectedVotingCallback() {

        if(isSelectedVoting) {
            UnSelectedVoting(idx);
        }
        else {
            SelectedVoting(idx, item.id);
        }
    }

    return (
        <>
            <div className='h-[40px] mb-[18px]'>
                <CardTitle sourceType={item.sourceType} proposerNicknames={item.proposerNicknames} aiCategory={item.aiCategory} />
            </div>
            <div className="flex w-full flex-1 flex-col px-[12px] pt-[32px] bg-bg-surface rounded-[16px]">
                <CardInfo item={item} />
                <button onClick={OnClickToggleSelectedVotingCallback} className={`flex justify-center items-center gap-[6px] w-full h-[64px] leading-[64px] mt-auto ${isSelectedVoting ? "text-brand600" : "text-text-secondary fill-text-secondary"} text-body border-dotted border-t border-t-[2px] border-t-border-default`}>
                    {
                        isSelectedVoting ? <SvgCircleCheckedBrand/> : <SvgCircleCheckedBrandDefault className="fill-text-secondary"/>
                    }
                    투표하기
                </button>
            </div>
        </>
    )
}