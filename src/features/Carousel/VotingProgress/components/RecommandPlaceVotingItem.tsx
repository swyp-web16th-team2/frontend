import { useShallow } from "zustand/shallow";

import { SvgHeart } from "@/shared/icon/svh.heart";
import { SvgSiren } from "@/shared/icon/svg.siren";
import { SvgSparkle } from "@/shared/icon/svg.sparkle";
import { Badge } from "@/shared/ui/Badge";
// import { SvgFire } from "@/shared/icon/svg.fire";
import { SvgCircleCheckedBrand, SvgCircleCheckedBrandDefault } from "@/shared/icon/svg.circle.checked";

import { useVotingProgressStore } from "@/entities/space/store/useVotingProgressStore";

interface RECOMMAND_PLACE_VOTING_ITEM extends LAYOUT_CHILD {
    item : ITEM.CANDIDATES,
    idx : number,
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
                <p className="relative inline-flex items-center gap-[4px] p-[8px_16px] text-brand600 text-body bg-bg-surface rounded-[12px] after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block  after:border-bg-surface after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent
                ">
                    {
                        item.sourceType === "USER" && 
                        <> <SvgSiren/> {item.proposerNicknames.length > 1 ? `우리 멤버 믿고 가자` : `${item.proposerNicknames[0]} 믿고 가자`} </>
                    }
                    {
                        item.sourceType === "AI" && 
                        <> 
                            {!item.aiCategory && <> <SvgSiren/> {item.proposerNicknames.length > 1 ? `우리 멤버 믿고 가자` : `${item.proposerNicknames[0]} 믿고 가자`} </>}
                            { item.aiCategory === "MIDPOINT" && <><SvgSparkle/> 공평한 중간 위치</> }
                            {/* { item.aiCategory === "NEARBY" && <><SvgFire/> 제일 핫한</> } */}
                            { item.aiCategory === "COMMON_TASTE" && <><SvgHeart/> 우리 취향 천생연분</> }
                        
                        </>
                    }
                </p>
            </div>
            <div className="flex w-full flex-1 flex-col px-[12px] pt-[32px] bg-bg-surface rounded-[16px]">
                <dl className="mb-[24px] [&>dd]:text-gray600 [&>dd]:text-body">
                    <dt className="text-title-m">{item.name}</dt>
                    <dd className="mt-[4px]">{item.address}</dd>
                    <dd className="h-[24px] my-[24px]">
                        {item.subwayLine && <Badge contents={item.subwayLine} className={`inline-block bg-[]`} />}
                    </dd>
                    <dd className="h-[48px] break-keep">
                        {
                            item.sourceType === "USER"
                            && 
                            <>
                                {
                                    item.proposerCount > 1 ?<> 
                                        우리 멤버 {item.proposerCount}명이 함께 <br/>
                                        제안한 장소 믿고 가볼까요?                                                            
                                    </> : <>
                                        {item.proposerNicknames[0]} 멤버가 <br/>
                                        제안한 장소 믿고 가볼까요?                                                            
                                    </>
                                }
                            </>
                        }
                        {
                            item.sourceType === "AI" &&
                            <>
                                { !item.aiCategory && 
                                    <>
                                        {
                                        item.proposerNicknames.length > 1 ? 
                                        <>우리 멤버 {item.proposerNicknames.length}명이 함께<br/>제안한 장소 믿고 가볼까요?</> 
                                        : 
                                        <>{item.proposerNicknames[0]} 멤버가<br/>제안한 장소 믿고 가볼까요?</> 
                                        }
                                    </>
                                }
                                { item.aiCategory === "MIDPOINT" && <>멤버들의 출발 위치를 고려해<br/>공평한 중간 위치를 추천할게요!</> }
                                {/* { item.aiCategory === "NEARBY" && <><SvgFire/> 제일 핫한</> } */}
                                { item.aiCategory === "COMMON_TASTE" && <>멤버들의 겹치는 취향을 발견해<br/>딱 맞는 장소를 추천할게요!</> }
                            </>
                        }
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