import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { BtnBackChapterFormInvitationUser } from "@/features/Button/Button.FormBackChapter";
import { BtnSpaceFormHeaderShare } from "@/features/Button/Button.SpaceFormHeaderShare";

import { Pagination } from "@/shared/ui/Pagination";

export const HeaderInvitationUserForm = () => {

    const currentIdx = useSpaceFormPaginationStore(state => state.currentIdx);

    return (
        <header className="sticky top-0 flex justify-between items-center w-full h-[48px] bg-[#fff] z-1">
            {
                currentIdx !== 0 && <BtnBackChapterFormInvitationUser/>
            }
            <div className="absolute top-1/2 left-1/2 -translate-1/2">
                <Pagination length={3} idx={currentIdx} />
            </div>
            <BtnSpaceFormHeaderShare className="absolute top-1/2 right-0 -translate-y-1/2"/>
        </header>
    )
}