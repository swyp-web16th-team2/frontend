import { twMerge } from "@/shared/util/twMerge"

import type { ComponentPropsWithRef, ElementType } from "react"

type BUTTON<T extends ElementType = "button"> = {
    as?: T
    className?: string
} & Omit<ComponentPropsWithRef<T>, "as" | "className">

export const Button = <T extends ElementType = "button">({ as, className, ...props } : BUTTON<T>) => {

    const Component = as??"button"

    return (
        <Component className={twMerge("inline-flex justify-center items-center h-[48px] text-text-primary text-label border border-transparent rounded-[100px] disabled:text-text-disabled  disabled:bg-bg-disabled disabled:pointer-events-none", className??"")} {...props} />
    )
}
