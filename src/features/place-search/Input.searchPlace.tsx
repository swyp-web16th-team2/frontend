import { useRef } from "react";

import { useFormContext, useWatch } from "react-hook-form";

import { SearchBar } from "@/shared/components/SearchBar"


export const InputSearchMyPlace = () => {
    
    const { control, setValue } = useFormContext<FORM.SPACE_STARTING_POINT_ITEM>();

    const inputStartingPoint = useWatch({ control, name: "inputStartingPoint" });

    const debounceTimer = useRef<NodeJS.Timeout | null>(null);

    function OnInputCallback(e: React.InputEvent<HTMLInputElement>) {
        const value = e.currentTarget.value.replace(/ /g, '');

        if (debounceTimer["current"] !== null) {
            clearTimeout(debounceTimer["current"]);
            debounceTimer["current"] = null;
        }

        if (value === inputStartingPoint) return;

        if (value === "") return setValue("inputStartingPoint", "");

        debounceTimer["current"] = setTimeout(() => {
            debounceTimer["current"] = null;
            setValue("inputStartingPoint", value);
        }, 500);
    }

    return (
        <div className="shrink-0 mt-[20px]">
            <SearchBar placeholder="지하철역, 장소 또는 지역을 입력해 주세요" onKeyDown={e => {
                if(e.code === "Enter") e.preventDefault()
            }} onInput={OnInputCallback}/>
            <ul className="min-h-[42px] mt-[12px] text-text-secondary text-label [&>li]:relative [&>li]:pl-[19px] [&>li]:break-keep [&>li:before]:content-[''] [&>li:before]:absolute [&>li:before]:top-[8px] [&>li:before]:left-[9px] [&>li:before]:inline-block [&>li:before]:size-[3px] [&>li:before]:bg-text-secondary [&>li:before]:rounded-full">
                <li>약속 당일 대략적인 출발 위치를 알려주세요.</li>
                <li>멤버들만 확인할 수 있으며 중간 지점 계산에 활용해요.</li>
            </ul>
        </div>    
    )
}