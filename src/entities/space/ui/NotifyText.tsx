import { SvgNotify } from "@/shared/icon/svg.notify";

interface NOTIFY_TEXT {
    /** true 시 색상 수정 text-text-on-brand bg-gray900 after:border-gray900  */
    isActive? : boolean
    text : string,
}

export const NotifyText = ({ text, isActive } : NOTIFY_TEXT) => {
    return (
        <p className={`absolute top-[-50px] left-1/2 -translate-x-1/2 flex items-center gap-[4px] h-[40px] px-[16px] text-text-on-brand ${isActive ? "bg-text-primary" : "bg-gray700"} rounded-[12px] whitespace-nowrap after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block ${isActive ? "after:border-gray900" : "after:border-gray700"} after:border-gray700 after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent`}>
            <SvgNotify/>
            {text}
        </p>
    )
}