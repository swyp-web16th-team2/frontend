import { useRef, useState } from "react";
import { useFormContext } from "react-hook-form";

import { SvgPasswordHide } from "@/shared/icon/svg.password.hide";
import { SvgPasswordShow } from "@/shared/icon/svg.password.show";

import { Input } from "@/shared/ui/Input";
import { Label } from "@/shared/ui/Label";
import { InputText } from "@/shared/ui/InputText";

import { OnValueLimit } from "@/shared/util/onValueLimit";

export const InputPassword = () => {

    const { register, formState : { errors } } = useFormContext<SPACE_MY_PROFILE_ITEM>();

    const { ref : passwordRef } = register("myPassword");

    const [ isVisible, SetIsVisible ] = useState(true);

    const inputRef = useRef<HTMLInputElement>(null);

    function OnClickPasswordVisible() {

        SetIsVisible(!isVisible);
        inputRef.current?.focus();
    }

    return (
        <>
            <Label required>비밀번호</Label>
            <div className="relative">
                <Input
                    {...register("myPassword")}
                    className={errors.myPassword ? "border-border-error focus:border-border-error" : ""}
                    autoComplete="false"
                    ref={element => {
                        inputRef.current = element;
                        passwordRef(element);
                    }} 
                    type={isVisible ? "text" : "password"}     
                    inputMode="numeric"
                    maxLength={4}
                    onInput={OnValueLimit}
                    onBeforeInput={(event) => {
                        if (event.data && /[^0-9]/.test(event.data)) {
                            event.preventDefault();
                        }
                    }}
                    onPaste={(event) => {
                        if (/[^0-9]/.test(event.clipboardData.getData("text"))) {
                            event.preventDefault();
                        }
                    }}
                    placeholder="숫자 4자리 비밀번호를 입력해 주세요."
                />
                <button type="button" onClick={OnClickPasswordVisible} className="absolute top-1/2 right-0 -translate-1/2">
                    {
                        isVisible ? <SvgPasswordHide/> : <SvgPasswordShow/>
                    }
                </button>
            </div>
            <InputText text="숫자 4자리 비밀번호를 입력해 주세요" errorText={errors.myPassword?.message??""} />
        </>
    )
}