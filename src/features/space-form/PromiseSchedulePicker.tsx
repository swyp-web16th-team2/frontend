import { useEffect, useState } from "react"
import { shift } from "@floating-ui/dom"
import DatePicker from "react-datepicker"

import "react-datepicker/dist/react-datepicker.css"

const TIME_INTERVAL_MINUTES = 30;

function getNextAvailableSlot(base: Date): Date {
    const next = new Date(base);
    const totalMinutes = next.getHours() * 60 + next.getMinutes();
    const nextSlotMinutes = (Math.floor(totalMinutes / TIME_INTERVAL_MINUTES) + 1) * TIME_INTERVAL_MINUTES;
    next.setHours(0, nextSlotMinutes, 0, 0);
    return next;
}

interface PickerProps {
    selected: Date | null
    onClose: () => void
    onChange: (date: Date | null) => void
}

export default function PromiseSchedulePicker({ selected, onClose, onChange }: PickerProps) {
    const [minDate, setMinDate] = useState(() => getNextAvailableSlot(new Date()));

    useEffect(() => {
        const timer = setTimeout(() => setMinDate(getNextAvailableSlot(new Date())), minDate.getTime() - Date.now());
        return () => clearTimeout(timer);
    }, [minDate]);

    return (
        <DatePicker
            startOpen
            wrapperClassName="absolute inset-0 pointer-events-none opacity-0"
            tabIndex={-1}
            customInput={<input inert inputMode="none" />}
            preventOpenOnFocus
            onCalendarClose={onClose}
            portalId="promise-schedule-picker"
            popperModifiers={[shift({ padding: 12 })]}
            selected={selected}
            minDate={minDate}
            openToDate={selected ? undefined : minDate}
            filterTime={(time: Date) => time.getTime() > Date.now()}
            onChange={(date: Date | null) => {
                const nextDate = date && date.getTime() <= Date.now() ? getNextAvailableSlot(new Date()) : date;
                onChange(nextDate);
            }}
            showTimeSelect
            timeIntervals={TIME_INTERVAL_MINUTES}
            timeFormat="HH:mm"
            dateFormat="yyyy-MM-dd HH:mm"
        />
    )
}
