import { twMerge } from "@/shared/util/twMerge"

interface BADGE {
    contents : string | number
    className? : string
}


export const Badge = ({ contents, className } : BADGE) => {
    return (
        <span className={twMerge("inline-flex justify-center items-center size-[22px] text-text-on-brand text-label rounded-full", className??"")}>{contents}</span>
    )
}