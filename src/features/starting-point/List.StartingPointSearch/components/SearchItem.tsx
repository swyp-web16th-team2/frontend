import { useFormContext } from "react-hook-form";

import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"

interface STARTING_POINT_SEARCH_ITEM {
    item : ITEM.SEARCH_PLACE
}
export const StartingPointSearchItem = ({ item } : STARTING_POINT_SEARCH_ITEM) => {

    const { setValue } = useFormContext<FORM.SPACE_STARTING_POINT_ITEM & FORM.SPACE_TASTE_COLLECTION>();

    const { isStartingPoint } = useSpaceFormValidataHook()

    function OnClickRegisterCallback() {
        setValue("startingPoint", item)
    }

    return (
        <li>
            <button data-ga-button="출발지 검색 결과 선택"
            type="button"
            onClick={OnClickRegisterCallback}
            className={`flex justify-between items-center w-full h-[73px] px-[16px] rounded-[8px] ${isStartingPoint?.externalPlaceId === item.externalPlaceId && "bg-gray50"}`}>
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