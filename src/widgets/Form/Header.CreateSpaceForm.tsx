import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore"
import { BtnBackChapterFormCreateSpace } from "@/features/Button/Button.FormBackChapter";

export const HeaderCreateSpaceForm = () => {

    const currentIdx = useSpaceFormPaginationStore(state => state.currentIdx);

    return (
        <header className="sticky top-0 flex justify-between items-center w-full h-[48px] bg-[#fff] z-1">
            <BtnBackChapterFormCreateSpace/>
            <nav className="absolute top-1/2 left-1/2 -translate-1/2">
                <ol className="inline-flex gap-[8px]">
                    {
                        Array.from({length:4}).map((_, i) => {
                            return (
                                <li key={`스페이스-생성-현재-챕터-${i}`} className={`${i === currentIdx && "on"} block size-[6px] bg-[#DADEE3] rounded-[100%] duration-200 [&.on]:w-[18px] [&.on]:bg-[#2563EB] [&.on]:rounded-[16px]`} />            
                            )
                        })
                    }
                </ol>
            </nav>
        </header>
    )
}