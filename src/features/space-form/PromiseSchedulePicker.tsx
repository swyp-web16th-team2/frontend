import { useEffect, useState } from "react"
import { shift } from "@floating-ui/dom"
import DatePicker from "react-datepicker"

import "react-datepicker/dist/react-datepicker.css"

interface PickerProps {
    selected: Date | null
    onClose: () => void
    onChange: (date: Date | null) => void
}

const interval = 30
const slotMs = interval * 60_000

function firstSlot() {
    return new Date(Math.ceil(Date.now() / slotMs) * slotMs)
}

export default function PromiseSchedulePicker({ selected, onClose, onChange }: PickerProps) {
    const [earliest, setEarliest] = useState(firstSlot)

    useEffect(() => {
        const timer = setTimeout(() => setEarliest(firstSlot()), earliest.getTime() - Date.now() + 1)
        return () => clearTimeout(timer)
    }, [earliest])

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
            minDate={earliest}
            filterTime={time => time.getTime() >= Date.now()}
            onChange={(date: Date | null) => {
                // 날짜만 바꾸면 이전에 선택한 시각 또는 자정이 그대로 전달된다.
                const first = firstSlot()
                if (date && date < first) {
                    if (date.toDateString() === first.toDateString()) onChange(first)
                    return
                }
                onChange(date)
            }}
            showTimeSelect
            timeIntervals={interval}
            timeFormat="HH:mm"
            dateFormat="yyyy-MM-dd HH:mm"
        />
    )
}
