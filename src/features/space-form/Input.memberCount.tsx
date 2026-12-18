import { useFormContext, useWatch } from "react-hook-form"

import { SvgAdd } from "@/shared/icon/svg.add"
import { SvgMinus } from "@/shared/icon/svg.minus"
import { Label } from "@/shared/ui/Label"

export const ImputMemberCount = () => {

    const { control ,register, setValue } = useFormContext<FORM.SPACE_INFO_ITEM>();

    const currentMembers = useWatch({ control, name : "spaceExpectMembers" })

    function AddExpectMember() {
        if(currentMembers >= 8) return 

        setValue("spaceExpectMembers", currentMembers+1);
    }

    function MinusExpectMember() {
        if(currentMembers <= 2) return 

        setValue("spaceExpectMembers", currentMembers-1);
    }
    
    return (
        <>
            <Label required>예상 인원</Label>
            <div className="flex justify-between items-center h-[48px] p-[4px_9px] border border-border-default rounded-[8px] [&>button]:inline-flex [&>button]:justify-center [&>button]:items-center [&>button]:size-[40px] [&_svg]:fill-text-secondary">
                <button data-ga-button="인원 줄이기" onClick={MinusExpectMember} type="button"><SvgMinus/></button>
                <p className="text-text-primary">{currentMembers}명</p>
                <button data-ga-button="인원 늘리기" onClick={AddExpectMember} type="button"><SvgAdd/></button>
            </div>
            <p className="mt-[12px] text-text-secondary text-label">나를 포함해 최대 8명까지 참여할 수 있어요</p>
            <input  {...register("spaceExpectMembers", {valueAsNumber : true})} type="number" hidden />
        </>
    )
}
