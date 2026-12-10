// import { SvgSiren } from "@/shared/icon/svg.siren";
// import { SvgSparkle } from "@/shared/icon/svg.sparkle";
import { Badge } from "@/shared/ui/Badge";
import { SvgCircleCheckedBrand, SvgCircleCheckedBrandDefault } from "@/shared/icon/svg.circle.checked";
import { useVotingProgressStore } from "@/entities/space/store/useVotingProgressStore";
import { useShallow } from "zustand/shallow";

interface RECOMMAND_PLACE_VOTING_ITEM {
    item : ITEM.CANDIDATES,
    idx : number
}

// /** 지하철 노선 컬러 */
// const lineColor : { [key : number] : string } = {
//     "1" : "#263c96",
//     "2" : "#3cb44a",
//     "3" : "#ef7c00",
//     "4" : "#299ad6",
//     "5" : "#8936e0",
//     "6" : "#ad4a00",
//     "7" : "#697215",
//     "8" : "#e6186c",
//     "9" : "#cba334"
// }

export const RecommandPlaceVotingItem = ({ item, idx } : RECOMMAND_PLACE_VOTING_ITEM) => {

    const { SelectedVoting, UnSelectedVoting } = useVotingProgressStore(useShallow(state => ({
        SelectedVoting : state.SelectedVoting,
        UnSelectedVoting : state.UnSelectedVoting
    })));

    const isSelectedVoting = useVotingProgressStore(
        state => state.currentVoting.has(idx)
    );

    function OnClickToggleSelectedVotingCallback() {
        
        if(isSelectedVoting) {
            UnSelectedVoting(idx);
        }
        else {
            SelectedVoting(idx);
        }
    }

    return (
        <>
            <div className='h-[40px] mb-[18px]'>
                {/* {
                    item.notice && 
                    <p className="relative inline-flex items-center gap-[4px] p-[8px_16px] text-brand600 text-body bg-bg-surface rounded-[12px] after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block  after:border-bg-surface after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent
                    ">
                        { item.noticeType === "member-pick" && <SvgSiren/> }
                        { item.noticeType === "center-pick" && <SvgSparkle/> }
                        {item.notice}
                    </p>
                } */}
            </div>
            <div className="flex w-full flex-1 flex-col px-[12px] pt-[32px] bg-bg-surface rounded-[16px]">
                <dl className="mb-[24px] [&>dd]:text-gray600 [&>dd]:text-body">
                    <dt className="text-title-m">{item.name}</dt>
                    <dd className="mt-[4px]">{item.address}</dd>
                    <dd className="h-[24px] my-[24px]">
                        {item.subwayLine && <Badge contents={item.subwayLine} className={`inline-block bg-[]`} />}
                    </dd>
                    <dd className="break-keep">
                        우리 멤버 2명이 함께 <br/>
                        제안한 장소 믿고 가볼까요?
                    </dd>
                </dl>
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