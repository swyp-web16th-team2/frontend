import { useEffect, useRef, useState } from "react";

import { useFormContext, useWatch } from "react-hook-form";

import { OnValueLimit } from "@/shared/util/onValueLimit";

// import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { Portal } from "@/shared/ui/Portal";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { InputText } from "@/shared/ui/InputText";
import { TextField } from "@/shared/components/TextField";
import { useNicknameLayerStore } from "@/entities/nicknames/store/useNicknameLayerStore";

export const InputNicknameLayer = () => {

    const [ errorMessage, SetErrorMessage ] = useState("");

    const [ isMount, SetIsMount ] = useState(false);

    const { setValue,  control, clearErrors } = useFormContext<FORM.SPACE_MY_PROFILE_ITEM>();

    const inputRef = useRef<HTMLInputElement>(null);

    const currentValue = useWatch({ control, name : "myNickname" });

    const currentUserNickNameLength = useWatch({ control, name : "myNickNameLength" });

    const ToggleSetNicknameLayer = useNicknameLayerStore(state => state.ToggleSetNicknameLayer);

    /** transition 종료시 이벤트 */
    function OnTransitionEndCallback() {
        if(!isMount) ToggleSetNicknameLayer();
    }

    /** 백그라운드 레이어 클릭 이벤트(닉네임 버튼 닫기) */
    function OnClickLayerCallback(e : React.MouseEvent<HTMLDivElement>) {
        if(e.target !== e.currentTarget) return

        SetIsMount(false);
    }

    /** on input 이벤트 */
    function OnInputCallback(e : React.InputEvent<HTMLInputElement>) {
        
        const input = inputRef.current;

        OnValueLimit(e);

        if(input) {
            const value = e.currentTarget.value
            input.value = value
            setValue("myNickNameLength",value.length);

            if(input.classList.contains("border-border-error")) {
                input.classList.remove("border-border-error");
            }
        }
    }

    /** input창 비우기 이벤트 */
    function OnClickInputClearCallback() {
        setValue("myNickNameLength", 0);
    }

    /** "이걸로 할래요"버튼 클릭 이벤트 */
    function OnClickNicknameSubmitCallback() {

        const input = inputRef.current;

        if(!input) return

        if(!input.value) {
            if(!input.classList.contains("border-border-error")) input.classList.add("border-border-error!");
            SetErrorMessage("최대 8자까지 이름을 입력해주세요.");
            return 
        }

        clearErrors("myNickname");

        if(errorMessage) SetErrorMessage("");

        setValue("myNickname", input.value);
        
        SetIsMount(false);
    }

    function OnKeyDownEnterKeyCallback(e : React.KeyboardEvent<HTMLInputElement>) {
        if(e.code !== "Enter") return 

        OnClickNicknameSubmitCallback()
    }

    useEffect(() => {

        setValue("myNickNameLength", currentValue.length);

        const timer = setTimeout(() => {
            SetIsMount(true);

            // document.body.style.overflow = "hidden"

            clearTimeout(timer);
        }, 250);

    },[])
     
    return (
        <Portal>
            <BackgroundLayer onClick={OnClickLayerCallback}>
                <article className={`${isMount && "on"} absolute bottom-0 left-1/2 translate-y-[100%] -translate-1/2 w-[390px] p-[32px_20px_20px] bg-bg-surface rounded-[20px_20px_0_0] duration-200 [&.on]:translate-y-0`} onTransitionEnd={OnTransitionEndCallback}>
                    <h2 className="mb-[20px] text-sub-title">
                        멤버들과 함께 소통할 <br/>
                        나만의 닉네임을 입력해주세요.
                    </h2>
                    {/* <Input onKeyDown={OnKeyDownEnterKeyCallback} ref={inputRef}  defaultValue={currentValue??""} maxLength={8} onInput={OnInputCallback} className={`w-full placeholder:text-text-secondary`} placeholder="나만의 닉네임을 입력해 주세요." /> */}
                    <TextField onKeyDown={OnKeyDownEnterKeyCallback} cancelButtonCallback={OnClickInputClearCallback} ref={inputRef} defaultValue={currentValue??""} maxLength={8} onInput={OnInputCallback} className={` placeholder:text-text-secondary`} placeholder="나만의 닉네임을 입력해 주세요."/>
                    
                    <InputText 
                        text="최대 8자까지 입력할 수 있어요"
                        errorText={errorMessage}
                    >
                        <>{ !errorMessage && <span>{currentUserNickNameLength??0}/8</span>}</>
                    </InputText>
                    <Button disabled={!inputRef.current?.value} onClick={OnClickNicknameSubmitCallback} className="w-full mt-[20px] text-text-on-brand bg-brand600" type="button">이걸로 할래요</Button>
                </article>
            </BackgroundLayer>
        </Portal>
    )
}
