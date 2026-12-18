import { useMemo, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form"

import { fixedTaste } from "@/entities/space/data/taste";
import { GetSuffleQuestion } from "@/shared/util/getSuffleQuestion"

import { Button } from "@/shared/ui/Button";

export const ListTasteCollection = () => {

    const [ tasteMore, SetTasteMore ] = useState(false);

    const arr = useMemo(() => GetSuffleQuestion(fixedTaste, fixedTaste.length), []);

    const { setValue, control } = useFormContext<FORM.SPACE_TASTE_COLLECTION & FORM.SPACE_INFO_ITEM>();

    const selectedTaste = useWatch({ control, name : "tasteCollections" });

    function OnClickSelectedTaste(taste : string) {
        const arr = [...selectedTaste];

        if(arr.includes(taste)) {
            const idx = arr.indexOf(taste);

            arr.splice(idx, 1);
        }
        else {
            if(arr.length === 3) return
            arr.push(taste);
        }

        setValue("tasteCollections",arr);
    }

    return (
        <ul className="flex flex-wrap gap-[8px] mt-[20px]">
            {
                arr.slice(0, tasteMore ? arr.length-1 : 14).map(el => {
                    return <li key={`오늘의취향-${el}`}>
                        <Button data-ga-button="취향 선택 전환" onClick={() => {
                            OnClickSelectedTaste(el);
                        }}  type="button" className={`h-[40px] px-[16px] border ${selectedTaste.includes(el) ? "text-text-brand bg-brand50 border-border-brand" : "text-text-primary border-border-default"}`}>{el}</Button>
                    </li>
                })
            }
            {
                <li onClick={() => SetTasteMore(!tasteMore)}><button data-ga-button={tasteMore ? "취향 목록 닫기" : "취향 더보기"} type="button" className={`p-[8.5px_16px] text-text-primary text-label bg-bg-canvas border border-border-default rounded-full`}>{tasteMore ? "닫기" :"더보기"}</button></li>
            }
        </ul>
    )
}