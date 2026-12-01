import { twMerge } from "@/shared/util/twMerge"

interface SNACK_BAR {
    icon? : React.ReactElement,
    contents : string,
    className? : string
}

export const SnackBar = ({ icon, contents, className } : SNACK_BAR) => {

    return (
        <div className={twMerge("flex items-center w-[350px] h-[56px] px-[16px] text-text-on-brand text-body bg-gray900 rounded-[12px]",className??"")}>
            <div className="size-[24px] mr-[4px]">{icon}</div>
            {contents}
        </div>
    )
}