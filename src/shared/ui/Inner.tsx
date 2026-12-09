import { twMerge } from "../util/twMerge"

export const Inner = ({ className, children } : CLASS_APPEND_COMPONENT) => {
    return (
        <div className={twMerge("relative max-w-[390px] min-h-dvh mx-auto px-[20px]",className??"")}>
            {children}
        </div>  
    )
}