import { useFormContext, useWatch } from "react-hook-form"

import { Label } from "@/shared/ui/Label"
import { TextField } from "@/shared/components/TextField"
import { InputText } from "@/shared/ui/InputText"
import { OnValueLimit } from "@/shared/util/onValueLimit"

export const InputSpaceName = () => {

    const { register, resetField, control, formState : { errors } } = useFormContext<FORM.SPACE_CREATE_ITEM>();

    const currentValue = useWatch({ control, name : "spaceName" });

    return (
        <>
            <Label htmlFor="spaceName" required>약속 이름</Label>
            <TextField maxLength={8} onInput={OnValueLimit} className={`${errors?.spaceName?.message && "border-border-error!"}`} {...register("spaceName")} id="spaceName" placeholder="스페이스 이름을 입력해주세요." cancelButtonCallback={() => resetField("spaceName")} />
            <InputText
                text="최대 8자까지 입력할 수 있어요"
                errorText={errors.spaceName?.message??""}
            >
                <>
                    {!errors.spaceName?.message && <span>{currentValue.length}/8</span>}
                </>
            </InputText>
        </>
    )
}