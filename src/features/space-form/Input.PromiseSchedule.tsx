import { isAvailableSchedule, scheduleError } from "@/model/model.space"
import { lazy, Suspense, useRef, useState } from "react"

import { useController, useFormContext } from "react-hook-form"
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner"
import { Label } from "@/shared/ui/Label"
import { TextField } from "@/shared/components/TextField"
import { InputText } from "@/shared/ui/InputText"

const PromiseSchedulePicker = lazy(() => import("./PromiseSchedulePicker"))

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

    const { field, fieldState: { error } } = useController({
        control,
        name: "spacePromiseSchedule",
        rules: { validate: value => isAvailableSchedule(value) || scheduleError },
    });
    
    const [isPickerOpen, setIsPickerOpen] = useState(false);
    const scheduleInputRef = useRef<HTMLInputElement>(null);
    const selected = field.value ? new Date(field.value) : null;
    const scheduleText = selected ? scheduleFormatter.format(selected) : "";

    function openDatePicker() {
        setIsPickerOpen(true);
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
                {isPickerOpen && (
                    <Suspense fallback={<LoadingSpinner className="absolute! right-3 top-2"/>}>
                        <PromiseSchedulePicker
                            selected={selected}
                            onClose={() => {
                                setIsPickerOpen(false);
                                if (document.activeElement === document.body) scheduleInputRef.current?.focus();
                            }}
                            onChange={date => {
                                field.onChange(date?.toISOString() ?? "");
                                if (date) clearErrors(field.name);
                            }}
                        />
                    </Suspense>
                )}
            </div>
            <InputText errorText={error?.message ?? ""} />
        </>
    )
}
