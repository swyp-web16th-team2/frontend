import { useFormContext } from "react-hook-form";

import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"

interface STARTING_POINT_SEARCH_ITEM {
    item : ITEM.SEARCH_PLACE
}
export const RecommandPlaceSearchItem = ({ item } : STARTING_POINT_SEARCH_ITEM) => {

    const { setValue } = useFormContext<FORM.SPACE_TASTE_COLLECTION>();

    const { isSelectedRecommandPlace } = useSpaceFormValidataHook()

    function OnClickRegisterCallback() {
        setValue("selectedRecommandPlace", item)
    }

    return (
        <li>
            <div data-ga-button="추천 장소 검색 결과 선택"
            onClick={OnClickRegisterCallback}
            className={`flex justify-between items-center w-full h-[73px] px-[16px] rounded-[8px] ${isSelectedRecommandPlace?.externalPlaceId === item.externalPlaceId && "bg-gray50"}`}>
                <dl className="text-left">
                    <dt className="text-primary text-body">{item.name}</dt>
                    <dd className="text-text-secondary text-label">{item.district} {item.subwayLine? ` | ${item.subwayLine}` : ""}</dd>
                </dl>
                {
                    isSelectedRecommandPlace?.externalPlaceId === item.externalPlaceId && <SvgCircleCheckedBrand />
                }
            </div>
        </li>
    )
}
