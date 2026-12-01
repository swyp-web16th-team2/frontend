import { useRef } from "react"

import { useFormContext, useWatch } from "react-hook-form"

import { Label } from "@/shared/ui/Label"
import { TextField } from "@/shared/components/TextField"
import { InputText } from "@/shared/ui/InputText"

export const InputPromiseSchedule = () => {

    const { control, register, resetField, formState : { errors }, clearErrors } = useFormContext<SPACE_CREATE_ITEM>();

    const dateTimeRef = useRef<HTMLInputElement>(null);

    const { ref: formRef, onChange, ...scheduleField } = register("spacePromiseSchedule");
    const schedule = useWatch({ control, name: "spacePromiseSchedule" });
    const scheduleText = schedule?.replaceAll("-", ".").replace("T", " ") ?? "";
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const minSchedule = `${today.getFullYear()}-${month}-${day}T00:00`;

    /** 클릭시 datePicker 활성화 */
    function OnClickLabelCallback(e : React.MouseEvent<HTMLLabelElement, MouseEvent>) {
        const input = e.currentTarget.control;
        if (input instanceof HTMLInputElement && input.showPicker) {
            e.preventDefault();
            input.showPicker();
        }
    }

    /** text field 클릭시 dataPicker 활성화 */
    function OnClickTextFieldCallback() {
        dateTimeRef.current?.showPicker?.()
    }

    /** textfield x버튼 클릭 시 date picker 초기화 */
    function OnclickDatePickerResetCallback() {
        resetField("spacePromiseSchedule");
    }

    function OnChageDateCallback() {
        if(errors.spacePromiseSchedule) {
            clearErrors("spacePromiseSchedule");
        }
    }
    
    return (
        <>
            <Label htmlFor="promise-schedule" required onClick={OnClickLabelCallback}
            >약속 일정</Label>
            <TextField 
                readOnly 
                value={scheduleText}
                cancelButtonCallback={OnclickDatePickerResetCallback} 
                className={`${errors?.spacePromiseSchedule?.message && "border-border-error!"} caret-transparent focus:border-border-default`} 
                placeholder="약속 일정을 입력해 주세요" 
                onClick={OnClickTextFieldCallback} />
                <InputText 
                    errorText={errors.spacePromiseSchedule?.message??""}
                />
            <input min={minSchedule} id="promise-schedule" {...scheduleField} onChange={OnChageDateCallback} onInput={onChange} ref={element => {
                dateTimeRef.current = element;
                formRef(element)
            }} className="absolute opacity-0 w-0 h-0 z-[-999]" type="datetime-local" />

        </>
    )
}