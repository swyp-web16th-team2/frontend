import { useState } from "react"

import { LayerInputReportError } from "@/entities/reportError/ui/Layer.InputReportError";
import { SvgOpinion } from "@/shared/icon/svg.opinion"

export const ButtonReportError = ({ className } : CLASS_APPEND_COMPONENT) => {

    const [ isLayer, SetIsLayer ] = useState(false);

    function ToggleSetReportErrorLayer() { SetIsLayer(!isLayer) }

    return (
        <>
            <button className={className??""} onClick={ToggleSetReportErrorLayer}>
                <SvgOpinion/>
            </button>

            {
                isLayer && <LayerInputReportError hideCallback={ToggleSetReportErrorLayer}/>
            }
        </>
    )
}