import type { ComponentPropsWithoutRef } from "react"
import { twMerge } from "@/shared/util/twMerge"

type LABEL = Omit<CLASS_APPEND_COMPONENT, "children"> & ComponentPropsWithoutRef<"label"> & {
    required? : boolean
} 

export const Label = ({children, className, required, ...props} : LABEL) => {
    return (
        <label className={twMerge("text-label",className??"")} {...props}>{children} {required && <span className="relative top-[-5px] text-brand600 text-[0.9375rem] font-bold">*</span>} </label>
    )
}
