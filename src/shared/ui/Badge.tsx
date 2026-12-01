import { twMerge } from "@/shared/util/twMerge"

interface BADGE {
    contents : string | number
    className? : string
}


export const Badge = ({ contents, className } : BADGE) => {
    return (
        <span className={twMerge("size-[22px] text-text-on-brand rounded-full", className??"")}>{contents}</span>
    )
}