import type { ComponentPropsWithRef } from "react";

import { twMerge } from "@/shared/util/twMerge";

type INPUT = ComponentPropsWithRef<"input"> 

export const Input = ({ placeholder, className, ref, ...props } : INPUT) => {
    return (
        <input ref={ref} className={twMerge("block min-w-[268px] h-[48px] leading-button-label px-[16px] text-body border border-border-default rounded-[8px] outline-none focus:border-border-focus disabled:bg-bg-canvas]", className??"")} placeholder={placeholder??""} {...props} />
    )
}
