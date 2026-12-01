import { useFormContext, useWatch } from "react-hook-form"

import { BtnSubmitStartingPoint } from "@/features/Button/Button.SubmitMyStartingPoint";
import { InputSearchMyPlace } from "@/features/Input/Input.searchPlace";
import { ListStartingPointSearch } from "@/features/List/List.StartingPointSearch";

export const ChapterMyStartingPoint = () => {

    const { control } = useFormContext<SPACE_INFO_ITEM>();

    const spaceName = useWatch({
        control,
        name : "spaceName"
    });

    return (
        <section className="relative w-full">
            <h2 className="text-title-b">
                <span className="block mb-[4px] text-text-secondary text-body">{spaceName}</span>
                <span className="whitespace-pre-line">
                    약속 당일 어디서 <br/>
                    출발하시는지 알려주세요
                </span>
            </h2>

            <InputSearchMyPlace/>
            <article className="mt-[32px] mb-[172px]">
                <h2 className="sr-only">검색한 지역 리스트</h2>
                <ListStartingPointSearch/>
            </article>

            <BtnSubmitStartingPoint/>
        </section>
    )
}