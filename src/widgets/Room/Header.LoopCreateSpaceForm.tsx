import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore"
import { BtnBackChapterFormMytaste } from "@/features/space-form/backChapter/Button.FormBackChapter";
import { Pagination } from "@/shared/ui/Pagination";

export const HeaderLoopCreateSpaceForm = () => {

    const currentIdx = useSpaceFormPaginationStore(state => state.currentIdx);

    return (
        <header className="sticky top-0 flex justify-between items-center w-full h-[48px] bg-[#fff] z-1">
            <BtnBackChapterFormMytaste/>
            <div className="absolute top-1/2 left-1/2 -translate-1/2">
                <Pagination length={3} idx={currentIdx} />
            </div>
        </header>
    )
}