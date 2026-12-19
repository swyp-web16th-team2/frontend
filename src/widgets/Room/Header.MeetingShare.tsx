import { BtnSpaceFormHeaderShare } from "@/features/invitation/Button.SpaceFormHeaderShare"
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error"
import { twMerge } from "@/shared/util/twMerge"

export const HeaderMeetingShare = ({ className, showShare = true } : CLASS_APPEND_COMPONENT & { showShare?: boolean }) => {

    return (
        <>
            <header className={twMerge("sticky top-0 flex justify-end items-center gap-[12px] w-full h-[48px] bg-[#fff] z-10",className??"")}>
                <ButtonReportError/>
                {showShare && <BtnSpaceFormHeaderShare/>}
            </header>
        </>
    )
}