import { useEffect, useState } from "react";
import { CalcRemainingTime } from "../util/calcRemainingTime";

type TimerFormat = "hh-mm-ss" | "hh-mm" | "hh";

export const useTimerHook = (
    date: string,
    format: TimerFormat = "hh-mm-ss",
): { hours: string; minutes?: string; seconds?: string } => {
    const [remainingTime, setRemainingTime] = useState(() => CalcRemainingTime(date));

    useEffect(() => {
        const deadline = Date.parse(date);
        setRemainingTime(CalcRemainingTime(date));

        if (!Number.isFinite(deadline) || deadline <= Date.now()) return;

        const timer = setInterval(() => {
            const expired = deadline <= Date.now();
            setRemainingTime(CalcRemainingTime(date));
            if (expired) clearInterval(timer);
        }, 1000);

        return () => clearInterval(timer);
    }, [date]);

    const { hours, minutes } = remainingTime;
    if (format === "hh") return { hours };
    if (format === "hh-mm") return { hours, minutes };
    return remainingTime;
}
