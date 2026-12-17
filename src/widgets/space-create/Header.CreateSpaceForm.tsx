import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore"
import { BtnBackChapterFormCreateSpace } from "@/features/space-form/backChapter/Button.FormBackChapter";
import { Pagination } from "@/shared/ui/Pagination";
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error";

interface HEADER_CREATE_FORM {
    paginationLength? : number
}

export const HeaderCreateSpaceForm = ({ paginationLength = 4 } : HEADER_CREATE_FORM) => {

    const currentIdx = useSpaceFormPaginationStore(state => state.currentIdx);

    return (
        <header className="sticky top-0 flex justify-between items-center w-full h-[48px] bg-[#fff] z-1">
            <BtnBackChapterFormCreateSpace/>
            <div className="absolute top-1/2 left-1/2 -translate-1/2">
                <Pagination length={paginationLength} idx={currentIdx} />
            </div>

            <ButtonReportError/>
        </header>
    )
}