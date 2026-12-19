import { useFormContext, useWatch } from "react-hook-form"

import { Label } from "@/shared/ui/Label"
import { TextField } from "@/shared/components/TextField"
import { InputText } from "@/shared/ui/InputText"
import { OnValueLimit } from "@/shared/util/onValueLimit"

export const InputMeetingName = () => {

    const { register, resetField, control, formState : { errors } } = useFormContext<FORM.SPACE_PATCH_ITEM>();

    const currentValue = useWatch({ control, name : "meetingName" });

    return (
        <>
            <Label htmlFor="meetingName" required>약속 이름</Label>
            <TextField maxLength={8} onInput={OnValueLimit} className={`${errors?.meetingName?.message && "border-border-error!"}`} {...register("meetingName")} id="meetingName" placeholder="약속 이름을 입력해주세요." cancelButtonCallback={() => resetField("meetingName")} />
            <InputText
                text="최대 8자까지 입력할 수 있어요"
                errorText={errors.meetingName?.message??""}
            >
                <span>{currentValue.length}/8</span>
            </InputText>
        </>
    )
}