import { useEffect, useState } from "react";

import { useController, useFormContext, useWatch } from "react-hook-form";

import { Label } from "@/shared/ui/Label";
import { Input } from "@/shared/ui/Input";
import { InputText } from "@/shared/ui/InputText";
import { TextField } from "@/shared/components/TextField";
import { lazyWithSpinner } from "@/shared/ui/lazyWithSpinner"

const LayerInputNickname = lazyWithSpinner(() => import("@/entities/nicknames/ui/Layer.input.nickname").then(module => module.LayerInputNickname))

export const InputNickname = () => {

    const [ isLayer, SetIsLayer ] = useState(false);

    function ToggleSetNicknameLayer() { SetIsLayer(!isLayer) }

    const { register, control , formState : { errors } , clearErrors} = useFormContext<FORM.SPACE_MY_PROFILE_ITEM>();

    const currentValue = useWatch({ control, name : "myNickname" });

    useEffect(() => {
        if(currentValue) clearErrors("myNickname");
    },[currentValue, clearErrors]);
    return (
        <>
            <Label onClick={ToggleSetNicknameLayer} required>닉네임</Label>

            <Input {...register("myNickname")} onClick={ToggleSetNicknameLayer} value={currentValue??""} placeholder="닉네임을 입력해주세요." readOnly className={`w-full caret-transparent focus:border-border-default ${errors.myNickname?.message ?  "border-border-error!" : ""}`}/>

            <InputText 
                text="최대 8자까지 입력할 수 있어요"
                errorText={errors.myNickname?.message}
            >
                <>{ !errors.myNickname?.message && <span>{currentValue?.length??0}/8</span>}</>
            </InputText>

            {
                isLayer && <LayerInputNickname hideCallback={ToggleSetNicknameLayer}/>
            }
        </>
    )
}

export const InputNicknamePatch = () => {

    const { control } = useFormContext<SPACE_MY_PROFILE_PATCH_ITEM>();
    
    const { field, fieldState: { error } } = useController({ control, name: "myNickname" });

    const currentMyNickname = field.value ?? "";

    return (
        <>
            <Label className="inline-block mb-[12px]" htmlFor="input-nickname" required>새 닉네임</Label>  
            <TextField id="input-nickname" {...field} value={currentMyNickname} cancelButtonCallback={() => field.onChange("")} maxLength={8} onChange={e => field.onChange(e.currentTarget.value.slice(0, 8))} className={`placeholder:text-text-secondary`} placeholder="나만의 닉네임을 입력해 주세요."/>
            <InputText 
                text="최대 8자까지 입력할 수 있어요"
                errorText={error?.message ?? ""}
            >
                <span>{currentMyNickname.length}/8</span>
            </InputText>
        </>
    )
}
