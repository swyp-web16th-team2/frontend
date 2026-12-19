import { useRef, useState } from "react";
import { useFormContext, useFormState } from "react-hook-form";

import { SvgPasswordHide } from "@/shared/icon/svg.password.hide";
import { SvgPasswordShow } from "@/shared/icon/svg.password.show";

import { Input } from "@/shared/ui/Input";
import { Label } from "@/shared/ui/Label";
import { InputText } from "@/shared/ui/InputText";


export const InputPassword = () => {

    const { control, register } = useFormContext<FORM.SPACE_MY_PROFILE_ITEM>();

    const { errors } = useFormState({control, name : "myPassword"});

    const { ref : passwordRef, onChange : onPasswordChange, ...passwordField } = register("myPassword");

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
                    {...passwordField}
                    className={errors.myPassword ? "border-border-error focus:border-border-error" : ""}
                    autoComplete="false"
                    ref={element => {
                        inputRef.current = element;
                        passwordRef(element);
                    }} 
                    type={isVisible ? "text" : "password"}     
                    inputMode="numeric"
                    maxLength={4}
                    onChange={(event) => {
                        const input = event.currentTarget;
                        const digits = input.value.replace(/[^0-9]/g, "").slice(0, 4);

                        if (input.value !== digits) {
                            input.value = digits;
                        }

                        void onPasswordChange(event);
                    }}
                    onPaste={(event) => {
                        if (/[^0-9]/.test(event.clipboardData.getData("text"))) {
                            event.preventDefault();
                        }
                    }}
                    placeholder="숫자 4자리 비밀번호를 입력해 주세요."
                />
                <button aria-label="비밀번호 표시" aria-pressed={isVisible} data-ga-button="비밀번호 표시 전환" type="button" onClick={OnClickPasswordVisible} className="absolute top-1/2 right-0 -translate-1/2">
                    {
                        isVisible ? <SvgPasswordShow/> : <SvgPasswordHide/>
                    }
                </button>
            </div>
            <InputText text="숫자 4자리 비밀번호를 입력해 주세요" errorText={errors.myPassword?.message??""} />
        </>
    )
}
