import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { BtnSpaceFormHeaderShare } from "@/features/Button/Button.SpaceFormHeaderShare";
import { Pagination } from "@/shared/ui/Pagination";

export const HeaderMyTasteForm = () => {

    const currentIdx = useSpaceFormPaginationStore(state => state.currentIdx);

    return (
        <header className="sticky top-0 flex justify-end items-center w-full h-[48px] bg-[#fff] z-1">
            <BtnSpaceFormHeaderShare/>
            <div className="absolute top-1/2 left-1/2 -translate-1/2">
                <Pagination length={4} idx={currentIdx} />
            </div>
        </header>
    )
}