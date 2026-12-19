import { useTimerHook } from "@/shared/hooks/useTimerHook";

export const ProgressTimer = ({ date, label = "투표 마감까지" }: { date: string; label?: string }) => {

    const { hours, minutes } = useTimerHook(date, "hh-mm");

    return (
        <p className="text-text-secondary text-body">
            {label} {hours}시간 {minutes}분
        </p>
    )
}