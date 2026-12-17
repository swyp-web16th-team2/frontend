import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/shallow";

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";

export const BtnBackChapterFormCreateSpace = () => {

    const navigation = useNavigate();
    
    const { currentIdx, SetCurrendIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrendIdx : state.SetCurrentIdx
    })));

    function OnClickBackCallback() {

        if(currentIdx === 0) {
            window.history.length > 1 ? navigation(-1) : navigation("/");
        }
        else {
            SetCurrendIdx(currentIdx-1);
        }
    }

    return (
        <button type="button" aria-label="뒤로가기" onClick={OnClickBackCallback}>
            <SvgArrowLeft/>
        </button>
    )
}

export const BtnBackChapterFormMytaste = () => {

    const { currentIdx, SetCurrendIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrendIdx : state.SetCurrentIdx
    })));

    function OnClickBackCallback() {

        SetCurrendIdx(currentIdx-1);
    }

    if(currentIdx === 2) return <></>

    return (
        
        <button type="button" aria-label="뒤로가기" onClick={OnClickBackCallback}>
            <SvgArrowLeft/>
        </button>
    )
}

export const BtnBackChapterFormInvitationUser = ({ minIdx = 0 }: { minIdx?: number }) => {

    const navigation = useNavigate();

    const { currentIdx, SetCurrendIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrendIdx : state.SetCurrentIdx
    })));

    function OnClickBackCallback() {

        if(currentIdx <= minIdx) {
            window.history.length > 1 ? navigation(-1) : navigation("/");
        }
        else {
            SetCurrendIdx(currentIdx-1);
        }
    }

    return (
        <button type="button" aria-label="뒤로가기" onClick={OnClickBackCallback}>
            <SvgArrowLeft/>
        </button>
    )
}