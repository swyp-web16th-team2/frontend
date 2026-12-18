import { useState } from "react"

import { SvgOpinion } from "@/shared/icon/svg.opinion"
import { lazyWithSpinner } from "@/shared/ui/lazyWithSpinner"

const LayerInputReportError = lazyWithSpinner(() => import("@/entities/reportError/ui/Layer.InputReportError").then(module => module.LayerInputReportError))

export const ButtonReportError = ({ className } : CLASS_APPEND_COMPONENT) => {

    const [ isLayer, SetIsLayer ] = useState(false);

    function ToggleSetReportErrorLayer() { SetIsLayer(!isLayer) }

    return (
        <>
            <button data-ga-button="오류 제보 열기" className={className??""} onClick={ToggleSetReportErrorLayer}>
                <SvgOpinion/>
            </button>

            {
                isLayer && <LayerInputReportError hideCallback={ToggleSetReportErrorLayer}/>
            }
        </>
    )
}