import { BtnSpaceFormHeaderShare } from "@/features/invitation/Button.SpaceFormHeaderShare"
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error"
import { twMerge } from "@/shared/util/twMerge"

export const HeaderMeetingShare = ({ className } : CLASS_APPEND_COMPONENT) => {

    return (
        <>
            <header className={twMerge("sticky top-0 flex justify-end items-center gap-[12px] w-full h-[48px] bg-[#fff] z-1",className??"")}>
                <ButtonReportError/>
                <BtnSpaceFormHeaderShare/>
            </header>
        </>
    )
}