import { useFormContext, useWatch } from "react-hook-form";

import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"
import { useSearchPlaceHook } from "@/entities/space/hooks/useSearchPlaceHook";

export const ListStartingPointSearch = () => {

    const { control, setValue } = useFormContext<SPACE_STARTING_POINT_ITEM & SPACE_TASTE_COLLECTION>();
    const [inputStartingPoint, startingPoint] = useWatch({ control, name: ["inputStartingPoint", "startingPoint"] as const });

    const { list } = useSearchPlaceHook(inputStartingPoint ?? "");
    
    return (
        <ol className="h-[250px] overflow-y-auto unscrollbar [&>li.on]:bg-gray50 [&>li.on>svg]:block [&>li]:cursor-pointer">
            {
                list.map(page => {
                    if(!page) return <></>

                    return page.map((el, i) => {
                        return (
                            <li key={`더미데이터-출발지점-${i}`}>
                                <button 
                                type="button"
                                onClick={() => {
                                    if(el.장소 === startingPoint) return
                                    
                                    setValue("startingPoint", el.장소)
                                }}
                                className={`flex justify-between items-center w-full h-[73px] px-[16px]`}>
                                    <dl className="text-left">
                                        <dt className="text-primary text-body">{el.장소}</dt>
                                        <dd className="text-text-secondary text-label">{el.구} | {el.지하철역}</dd>
                                    </dl>
                                    {
                                        startingPoint === el.장소 && <SvgCircleCheckedBrand />
                                    }
                                </button>
                            </li>
                        )
                    })
                })    
            }
        </ol>
    )
}
