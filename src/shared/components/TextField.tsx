import { useRef, type ComponentPropsWithRef } from "react"

import { twMerge } from "@/shared/util/twMerge"
import { SvgCircleClose } from "../icon/svg.circle.close"
import { Input } from "../ui/Input"

type TEXT_FIELD = CLASS_APPEND_COMPONENT &ComponentPropsWithRef<"input"> & {
    cancelButtonCallback? : () => void
} 

export const TextField = ({ className, disabled, cancelButtonCallback, ref: externalRef, ...props } : TEXT_FIELD) => {

    const ref = useRef<HTMLInputElement>(null);

    function OnClickInputResetCallback() {
        if(!ref.current) return console.log("???")

        ref.current.value = "";
        ref.current.focus();

        cancelButtonCallback?.();
    }

    return (    
        <div className={"relative"}>
            <Input {...props} disabled={disabled} ref={(element) => {
                ref.current = element;
                if (typeof externalRef === "function") {
                    return externalRef(element);
                }
                if (externalRef) {
                    externalRef.current = element;
                }
            }} className={twMerge("w-[358px] h-[48px] pr-[51px]",className??"")}/>
            <button data-ga-button="입력 내용 지우기" type="button" onClick={OnClickInputResetCallback} className={`absolute top-1/2 right-[17px] -translate-y-1/2 ${disabled && "pointer-events-none"}`}><SvgCircleClose className="fill-text-secondary"/></button>
        </div>
    )
}
