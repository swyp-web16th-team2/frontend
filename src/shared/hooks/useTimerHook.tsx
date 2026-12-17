import { useEffect, useState } from "react";
import { CalcRemainingTime } from "../util/calcRemainingTime";

type TimerFormat = "hh-mm-ss" | "hh-mm" | "hh";

export const useTimerHook = (
    date: string,
    format: TimerFormat = "hh-mm-ss",
): { hours: string; minutes?: string; seconds?: string; expired: boolean } => {
    const [remainingTime, setRemainingTime] = useState(() => CalcRemainingTime(date));

    const [expiredDate, setExpiredDate] = useState<string | null>(null);

    useEffect(() => {
        const deadline = Date.parse(date);
        setRemainingTime(CalcRemainingTime(date));

        setExpiredDate(null);
        if (!Number.isFinite(deadline)) return;
        if (deadline <= Date.now()) {
            setExpiredDate(date);
            return;
        }

        const timer = setInterval(() => {
            const expired = deadline <= Date.now();
            setRemainingTime(CalcRemainingTime(date));
            if (expired) {
                clearInterval(timer);
                setExpiredDate(date);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [date]);

    const expired = expiredDate === date;
    const { hours, minutes } = remainingTime;
    if (format === "hh") return { hours, expired };
    if (format === "hh-mm") return { hours, minutes, expired };
    return { ...remainingTime, expired };
}
