import { BtnSpaceFormHeaderShare } from "@/features/invitation/Button.SpaceFormHeaderShare"
import { twMerge } from "@/shared/util/twMerge"

export const HeaderMeetingShare = ({ className } : CLASS_APPEND_COMPONENT) => {

    return (
        <>
            <header className={twMerge("sticky top-0 flex justify-end items-center w-full h-[48px] bg-[#fff] z-1",className??"")}>
                <BtnSpaceFormHeaderShare/>
            </header>
        </>
    )
}