import { useEffect } from "react";

import { useFormContext, useWatch } from "react-hook-form";

import { Label } from "@/shared/ui/Label";
import { Input } from "@/shared/ui/Input";
import { InputText } from "@/shared/ui/InputText";
import { useNicknameLayerStore } from "@/entities/nicknames/store/useNicknameLayerStore";

export const InputNickname = () => {

    const ToggleSetNicknameLayer = useNicknameLayerStore(state => state.ToggleSetNicknameLayer);

    const { control , formState : { errors } , clearErrors} = useFormContext<FORM.SPACE_MY_PROFILE_ITEM>();

    const currentValue = useWatch({ control, name : "myNickname" });

    useEffect(() => {
        if(currentValue) clearErrors("myNickname");
    },[currentValue, clearErrors]);
    return (
        <>
            <Label onClick={ToggleSetNicknameLayer} required>닉네임</Label>

            <Input onClick={ToggleSetNicknameLayer} value={currentValue??""} placeholder="닉네임을 입력해주세요." readOnly className={`w-full caret-transparent focus:border-border-default ${errors.myNickname?.message ?  "border-border-error!" : ""}`}/>

            <InputText 
                text="최대 8자까지 입력할 수 있어요"
                errorText={errors.myNickname?.message}
            >
                <>{ !errors.myNickname?.message && <span>{currentValue?.length??0}/8</span>}</>
            </InputText>
        </>
    )
}
