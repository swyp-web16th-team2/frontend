import { SvgCircleClose } from "@/shared/icon/svg.circle.close"

import { useFormContext } from "react-hook-form"

export const BtnClearRecommendReplace = () => {

    const { setValue } = useFormContext<FORM.SPACE_TASTE_COLLECTION>();

    function OnClickClearRecommendReplaceCallback() {
        setValue("recommendPlace", undefined);
        setValue("selectedRecommandPlace", undefined);
    }

    return (
        <button data-ga-button="추천 장소 초기화" onClick={OnClickClearRecommendReplaceCallback} type="button" className="fill-text-secondary">
            <SvgCircleClose/>
        </button>
    )
}
