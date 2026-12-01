import { twMerge } from "@/shared/util/twMerge"

interface INPUT_TEXT extends CLASS_APPEND_COMPONENT {
    text? : string
    errorText? : string
}

export const InputText = ({ text, errorText, children, className } : INPUT_TEXT) => {
    
    return (
        <p className={twMerge(`flex justify-between h-[21px] mt-[12px] ${errorText ? "text-text-error" : "text-text-secondary"} text-label`,className??"")}>
            {errorText ? errorText : text}
            {children}
        </p>
    )
}
