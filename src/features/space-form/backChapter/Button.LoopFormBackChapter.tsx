import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/shallow";

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";

export const BtnBackChapterFormCreateSpaceLoop = () => {

    const navigation = useNavigate();
    
    const { currentIdx, SetCurrendIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrendIdx : state.SetCurrentIdx
    })));

    function OnClickBackCallback() {

        if(currentIdx === 1) {
            window.history.length > 1 ? navigation(-1) : navigation("/");
        }
        else {
            SetCurrendIdx(currentIdx-1);
        }
    }

    return (
        <button data-ga-button="뒤로가기" type="button" aria-label="뒤로가기" onClick={OnClickBackCallback}>
            <SvgArrowLeft/>
        </button>
    )
}

export const BtnBackChapterFormInvitationUser = () => {

    const { currentIdx, SetCurrendIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrendIdx : state.SetCurrentIdx
    })));

    function OnClickBackCallback() {
        if(currentIdx === 0) return 

        SetCurrendIdx(currentIdx-1);
    }

    return (
        <button data-ga-button="뒤로가기" type="button" aria-label="뒤로가기" onClick={OnClickBackCallback}>
            <SvgArrowLeft/>
        </button>
    )
}