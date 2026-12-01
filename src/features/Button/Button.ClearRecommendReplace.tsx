import { SvgCircleClose } from "@/shared/icon/svg.circle.close"

import { useFormContext } from "react-hook-form"

export const BtnClearRecommendReplace = () => {

    const { setValue } = useFormContext<SPACE_TASTE_COLLECTION>();

    function OnClickClearRecommendReplaceCallback() {
        setValue("recommendPlace", "");
    }

    return (
        <button onClick={OnClickClearRecommendReplaceCallback} type="button" className="fill-text-secondary">
            <SvgCircleClose/>
        </button>
    )
}