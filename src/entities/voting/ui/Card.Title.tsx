import { SvgHeart } from "@/shared/icon/svh.heart";
import { SvgSiren } from "@/shared/icon/svg.siren";
import { SvgSparkle } from "@/shared/icon/svg.sparkle";
import { SvgFire } from "@/shared/icon/svg.fire";

interface CARD_INFO {
    isLeading? : ITEM.CANDIDATES["isLeading"],
    sourceType : ITEM.CANDIDATES["sourceType"],
    proposerNicknames : ITEM.CANDIDATES["proposerNicknames"],
    aiCategory : ITEM.CANDIDATES["aiCategory"]
}

export const CardTitle = ({ sourceType, proposerNicknames, aiCategory } : CARD_INFO ) => {
    return (
        <p className="relative inline-flex items-center gap-[4px] p-[8px_16px] text-brand600 text-body bg-bg-surface rounded-[12px] after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block  after:border-bg-surface after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent
                ">
            {
                sourceType === "USER" && 
                <> <SvgSiren/> {proposerNicknames.length > 1 ? `우리 멤버 믿고 가자` : `${proposerNicknames[0]} 믿고 가자`} </>
            }
            {
                sourceType === "AI" && 
                <> 
                    {!aiCategory && <> <SvgSiren/> {proposerNicknames.length > 1 ? `우리 멤버 믿고 가자` : `${proposerNicknames[0]} 믿고 가자`} </>}
                    { aiCategory === "MIDPOINT" && <><SvgSparkle/> 공평한 중간 위치</> }
                    { aiCategory === "NEARBY" && <><SvgFire/> 지금 제일 HOT한</> }
                    { aiCategory === "COMMON_TASTE" && <><SvgHeart/> 우리 취향 천생연분</> }
                
                </>
            }
        </p>
    )
}