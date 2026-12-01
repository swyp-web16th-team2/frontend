import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { Button } from "@/shared/ui/Button";

interface BTN_SUBMIT_STARTING_POINT {
    isInvitation? : boolean
}

export const BtnSubmitStartingPoint = ({ isInvitation } : BTN_SUBMIT_STARTING_POINT) => {

    const { isStartingPoint } = useSpaceFormValidataHook();

    const SetCurrentIdx = useSpaceFormPaginationStore(state => state.SetCurrentIdx);

    function OnClickSubmitCallback() {
        console.log(isInvitation,"GG")
        if(isStartingPoint) SetCurrentIdx(isInvitation ? 2 : 3);
    }

    return (
        <Button onClick={OnClickSubmitCallback} type="button" disabled={!isStartingPoint} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>여기서 출발해요</Button>   
    )
}