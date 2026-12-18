import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { Button } from "@/shared/ui/Button";

export const BtnSubmitMyProfile = () => {

    const { isNextMyProfile } = useSpaceFormValidataHook();

    const SetCurrentIdx = useSpaceFormPaginationStore(state => state.SetCurrentIdx);

    async function OnClickSubmitCallback() {
        if(!isNextMyProfile) return 

        SetCurrentIdx(1);
    }

    return (
        <Button data-ga-button="내 프로필 제출" onClick={OnClickSubmitCallback} type="button" disabled={!isNextMyProfile} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>다음</Button>
    )
}