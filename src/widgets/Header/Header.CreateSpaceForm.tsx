import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore"
import { BtnBackChapterFormCreateSpace } from "@/features/Button/backChapter/Button.FormBackChapter";
import { Pagination } from "@/shared/ui/Pagination";

export const HeaderCreateSpaceForm = () => {

    const currentIdx = useSpaceFormPaginationStore(state => state.currentIdx);

    return (
        <header className="sticky top-0 flex justify-between items-center w-full h-[48px] bg-[#fff] z-1">
            <BtnBackChapterFormCreateSpace/>
            <div className="absolute top-1/2 left-1/2 -translate-1/2">
                <Pagination length={4} idx={currentIdx} />
            </div>
        </header>
    )
}