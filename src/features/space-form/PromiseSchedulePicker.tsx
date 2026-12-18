import { shift } from "@floating-ui/dom"
import DatePicker from "react-datepicker"

import "react-datepicker/dist/react-datepicker.css"

interface PickerProps {
    selected: Date | null
    onClose: () => void
    onChange: (date: Date | null) => void
}

export default function PromiseSchedulePicker({ selected, onClose, onChange }: PickerProps) {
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
            minDate={new Date()}
            onChange={onChange}
            showTimeSelect
            timeIntervals={30}
            timeFormat="HH:mm"
            dateFormat="yyyy-MM-dd HH:mm"
        />
    )
}
