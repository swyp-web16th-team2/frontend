import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { BtnBackChapterFormInvitationUser } from "@/features/space-form/backChapter/Button.FormBackChapter";
import { BtnSpaceFormHeaderShare } from "@/features/invitation/Button.SpaceFormHeaderShare";

import { Pagination } from "@/shared/ui/Pagination";
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error";

interface HEADER_INVITATION_PROFILE_FORM {
    btnBackHideIdx? : number
}

export const HeaderInvitationForm = ({ btnBackHideIdx } : HEADER_INVITATION_PROFILE_FORM) => {

    const currentIdx = useSpaceFormPaginationStore(state => state.currentIdx);

    return (
        <header className="sticky top-0 flex justify-between items-center w-full h-[48px] bg-[#fff] z-1">
            {
                currentIdx !== btnBackHideIdx && <BtnBackChapterFormInvitationUser/>
            }
            <div className="absolute top-1/2 left-1/2 -translate-1/2">
                <Pagination length={3} idx={currentIdx} />
            </div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 flex items-center gap-[12px]">
                <ButtonReportError/>
                <BtnSpaceFormHeaderShare/>
            </div>
        </header>
    )
}