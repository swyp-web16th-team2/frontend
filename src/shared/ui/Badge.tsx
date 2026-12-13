import type { CSSProperties } from "react";

import { twMerge } from "@/shared/util/twMerge"

interface BADGE {
    contents : string | number
    className? : string,
    style? : CSSProperties
}


export const Badge = ({ contents, className, style } : BADGE) => {
    return (
        <span style={style} className={twMerge("inline-flex justify-center items-center size-[22px] text-text-on-brand text-label rounded-full", className??"")}>{contents}</span>
    )
}