import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/shallow";

import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";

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
        <button data-ga-button="뒤로가기" type="button" aria-label="뒤로가기" onClick={OnClickBackCallback}>
            <SvgArrowLeft/>
        </button>
    )
}

export const BtnBackChapterFormMytaste = () => {

    const [ params ] = useSearchParams();

    const isLoop = params.get("isLoop") === "true";

    const { currentIdx, SetCurrendIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrendIdx : state.SetCurrentIdx
    })));

    function OnClickBackCallback() {

        SetCurrendIdx(currentIdx-1);
    }

    if(currentIdx <= (isLoop ? 1 : 2)) return <></>

    return (
        
        <button data-ga-button="뒤로가기" type="button" aria-label="뒤로가기" onClick={OnClickBackCallback}>
            <SvgArrowLeft/>
        </button>
    )
}

export const BtnBackChapterFormInvitationUser = () => {

    const { spaceInquery } = useSpaceInqueryHook();

    const { navigation } = useNavigateHook();

    const { currentIdx, SetCurrendIdx } = useSpaceFormPaginationStore(useShallow(state => ({
        currentIdx : state.currentIdx,
        SetCurrendIdx : state.SetCurrentIdx
    })));

    function OnClickBackCallback() {

        if(currentIdx === 2) {
            SetCurrendIdx(currentIdx-1);
        }
        else {
            navigation(`/space/invitation/${spaceInquery?.spaceId}/profiles`);
        }
    }

    return (
        <button data-ga-button="뒤로가기" type="button" aria-label="뒤로가기" onClick={OnClickBackCallback}>
            <SvgArrowLeft/>
        </button>
    )
}