import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { useSpaceFormPaginationStore } from "@/shared/store/useSpaceFormPaginationStore";

import { Button } from "@/shared/ui/Button";

export const BtnSubmitStartingPoint = () => {

    const { isStartingPoint } = useSpaceFormValidataHook();

    const SetCurrentIdx = useSpaceFormPaginationStore(state => state.SetCurrentIdx);

    function OnClickSubmitCallback() {
        if(isStartingPoint) SetCurrentIdx(3);
    }

    return (
        <div className="relative">
            <div id="portal-snackbar"></div>
            <Button onClick={OnClickSubmitCallback} type="button" disabled={!isStartingPoint} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>여기서 출발해요</Button>   
        </div>
    )
}