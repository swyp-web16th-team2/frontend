import { Badge } from "@/shared/ui/Badge";

import { lineColor } from "@/entities/voting/util/lineColor";

export const CardSubwayLine = ({ subwayLines } : { subwayLines : ITEM.CANDIDATES["subwayLines"] }) => {
    return (
        <>
        {
            subwayLines.map(el => {
                                
                if(!lineColor[el]) return

                return <Badge style={{background : lineColor[el]}} key={`지하철-${el}`} contents={el[0] as string} />
            })
        }
        </>
    )
}