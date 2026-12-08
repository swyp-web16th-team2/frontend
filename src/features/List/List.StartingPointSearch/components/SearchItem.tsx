import { useFormContext } from "react-hook-form";

import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"

interface STARTING_POINT_SEARCH_ITEM {
    item : SEARCH_PLACE_ITEM
}
export const StartingPointSearchItem = ({ item } : STARTING_POINT_SEARCH_ITEM) => {

    const { setValue } = useFormContext<SPACE_STARTING_POINT_ITEM & SPACE_TASTE_COLLECTION>();

    const { isStartingPoint } = useSpaceFormValidataHook()

    function OnClickRegisterCallback() {
        setValue("startingPoint", item)
    }

    return (
        <li>
            <button 
            type="button"
            onClick={OnClickRegisterCallback}
            className={`flex justify-between items-center w-full h-[73px] px-[16px]`}>
                <dl className="text-left">
                    <dt className="text-primary text-body">{item.name}</dt>
                    <dd className="text-text-secondary text-label">{item.district} {item.subwayLine? ` | ${item.subwayLine}` : ""}</dd>
                </dl>
                {
                    isStartingPoint?.externalPlaceId === item.externalPlaceId && <SvgCircleCheckedBrand />
                }
            </button>
        </li>
    )
}