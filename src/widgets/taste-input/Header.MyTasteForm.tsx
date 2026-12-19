import { useSearchParams } from "react-router-dom";

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { BtnSpaceFormHeaderShare } from "@/features/invitation/Button.SpaceFormHeaderShare";
import { Pagination } from "@/shared/ui/Pagination";
import { BtnBackChapterFormMytaste } from "@/features/space-form/backChapter/Button.FormBackChapter";
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error";

export const HeaderMyTasteForm = () => {

    const [ params ] = useSearchParams();

    const currentIdx = useSpaceFormPaginationStore(state => state.currentIdx);

    return (
        <header className="sticky top-0 flex justify-between items-center w-full h-[48px] bg-[#fff] z-1">
            
            <div>
                <BtnBackChapterFormMytaste/>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-1/2">
                <Pagination length={params.get("isLoop") === "true" ? 3 : 4} idx={currentIdx} />
            </div>
            
            <div className="flex items-center gap-[12px]">
                <ButtonReportError/>
                <BtnSpaceFormHeaderShare/>
            </div>
        </header>
    )
}