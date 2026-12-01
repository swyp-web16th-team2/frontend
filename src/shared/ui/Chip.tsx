import type { ComponentPropsWithoutRef } from "react"

import { twMerge } from "@/shared/util/twMerge"

interface CHIP extends ComponentPropsWithoutRef<"button"> {
    variants?: "default" | "selected" | "disabled", 
    className?: string
} 

const styled = {
    
    "default" : "text-text-primary border-border-default",
    "selected" : "text-text-brand bg-bg-selected border-border-brand",
    "disabled" : "text-text-disabled bg-bg-subtle border-border-default"
};

export const Chip = ({ variants = "default", disabled = false, type = "button", className, ...props } : CHIP) => {
    const isDisabled = disabled || variants === "disabled"
    const state = isDisabled ? "disabled" : variants

    return (
        <button
            type={type}
            disabled={isDisabled}
            aria-pressed={variants === "selected"}
            className={twMerge(`inline-flex justify-center items-center w-[120px] h-[40px] border rounded-[100px] ${styled[state]}`, className??"")}
            {...props}
        />
    )
}
