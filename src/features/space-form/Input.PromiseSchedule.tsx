import { useRef } from "react"

import { useController, useFormContext } from "react-hook-form"
import { shift } from "@floating-ui/dom"
import DatePicker from "react-datepicker"

import "react-datepicker/dist/react-datepicker.css"

import { Label } from "@/shared/ui/Label"
import { TextField } from "@/shared/components/TextField"
import { InputText } from "@/shared/ui/InputText"

const scheduleFormatter = new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
});

export const InputPromiseSchedule = () => {
    const { control, resetField, clearErrors } = useFormContext<FORM.SPACE_CREATE_ITEM>();

    const { field, fieldState: { error } } = useController({ control, name: "spacePromiseSchedule" });
    
    const datePickerRef = useRef<DatePicker>(null);
    const scheduleInputRef = useRef<HTMLInputElement>(null);
    const selected = field.value ? new Date(field.value) : null;
    const scheduleText = selected ? scheduleFormatter.format(selected) : "";

    function openDatePicker() {
        datePickerRef.current?.setOpen(true);
    }

    function OnClickLabelCallback(e: React.MouseEvent<HTMLLabelElement>) {
        e.preventDefault();
        openDatePicker();
    }

    return (
        <>
            <Label className="inline-block mb-[12px]" htmlFor="promise-schedule" required onClick={OnClickLabelCallback}>약속 일정</Label>
            <div className="relative">
                <TextField
                    id="promise-schedule"
                    ref={element => {
                        scheduleInputRef.current = element;
                        field.ref(element);
                    }}
                    readOnly
                    inputMode="none"
                    value={scheduleText}
                    cancelButtonCallback={() => resetField(field.name)}
                    className={`${error ? "border-border-error!" : ""} caret-transparent focus:border-border-default`}
                    placeholder="약속 일정을 입력해 주세요"
                    onBlur={field.onBlur}
                    onClick={openDatePicker}
                    onKeyDown={e => {
                        if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                            e.preventDefault();
                            openDatePicker();
                        }
                    }}
                />
                <DatePicker
                    ref={datePickerRef}
                    wrapperClassName="absolute inset-0 pointer-events-none opacity-0"
                    tabIndex={-1}
                    customInput={<input inert inputMode="none" />}
                    preventOpenOnFocus
                    onCalendarClose={() => {
                        if (document.activeElement === document.body) {
                            scheduleInputRef.current?.focus();
                        }
                    }}
                    portalId="promise-schedule-picker"
                    popperModifiers={[shift({ padding: 12 })]}
                    selected={selected}
                    minDate={new Date()}
                    onChange={(date: Date | null) => {
                        field.onChange(date?.toISOString() ?? "");
                        if (date) clearErrors(field.name);
                    }}
                    showTimeSelect
                    timeIntervals={30}
                    timeFormat="HH:mm"
                    dateFormat="yyyy-MM-dd HH:mm"
                />
            </div>
            <InputText errorText={error?.message ?? ""} />
        </>
    )
}
