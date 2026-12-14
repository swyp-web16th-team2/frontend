import { SvgFire } from "@/shared/icon/svg.fire"

import { CardInfo } from "@/entities/voting/ui/Card.Info/Card.Info"

export const CompleteVotingWatingItem = ({ item } : { item : ITEM.CANDIDATES }) => {
    console.log("???",item.voteCount)
    return (
        <>
            <div className="h-[40px] mb-[18px]">
                {
                    item.isLeading &&
                    <p className="relative inline-flex items-center gap-[4px] p-[8px_16px] text-brand600 text-body bg-bg-surface rounded-[12px] after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block  after:border-bg-surface after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent
                    ">
                        <SvgFire/> 유력 후보
                    </p>
                }
            </div>
            <div className="flex w-full flex-1 flex-col px-[12px] pt-[32px] bg-bg-surface rounded-[16px]">
                <CardInfo item={item} />
                <div className="w-full h-[64px] leading-[64px] mt-auto text-brand600 text-body border-dotted border-t border-t-[2px] border-t-border-default">
                {
                    item.voteCount ? <span className="text-brand600">투표한 멤버 {item.voteCount??0}명</span> : <span className="text-gray600">투표한 멤버가 없어요</span>
                }
                </div>
            </div>
        </>
    )
}