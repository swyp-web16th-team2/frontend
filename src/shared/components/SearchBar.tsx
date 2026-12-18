import { useRef, useState } from "react"
import type { ComponentPropsWithRef } from "react";

import { twMerge } from "@/shared/util/twMerge"

import { SvgCircleClose } from "../icon/svg.circle.close"
import { Input } from "../ui/Input"
import { SvgSearch } from "../icon/svg.search"

type SEARCH_BAR = CLASS_APPEND_COMPONENT & ComponentPropsWithRef<"input"> 

export const SearchBar = ({ id, placeholder, className, disabled, defaultValue, ...props } : SEARCH_BAR) => {

    const [ isFocus, SetIsFocus ] = useState(false)

    const ref = useRef<HTMLInputElement>(null);
    
    function OnClickInputResetCallback() {
        if(!ref.current) return console.log("???")

        ref.current.value = "";
        ref.current.dispatchEvent(new Event("input", { bubbles: true }));
        ref.current.focus();
    }

    return ( 
        <div className={"relative border border-border-default rounded-[8px]"}>
            <Input {...props} defaultValue={defaultValue} onBlur={() => SetIsFocus(false)} onFocus={() => SetIsFocus(true)} id={id??""} disabled={disabled} ref={ref} placeholder={placeholder??""} className={twMerge("w-[358px] h-[48px] pr-[51px] border-none",className??"")}/>
            <button data-ga-button="검색어 지우기" onMouseDown={e => e.preventDefault()} type="button" onClick={OnClickInputResetCallback} className={`absolute top-1/2 right-[17px] -translate-y-1/2 ${ !isFocus && "pointer-events-none cursor-default!" } ${disabled && "pointer-events-none"}`}>
            {
                isFocus ? <SvgCircleClose className="fill-text-secondary"/> : <SvgSearch/>
            }
            </button>
        </div>
    )
}