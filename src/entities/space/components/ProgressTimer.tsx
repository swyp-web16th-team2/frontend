import { useTimerHook } from "@/shared/hooks/useTimerHook";

export const ProgressTimer = ({ date }: { date: string }) => {

    const { hours, minutes } = useTimerHook(date, "hh-mm");

    return (
        <p className="text-text-secondary text-body">
            투표 마감까지 {hours}시간 {minutes}분 
        </p>
    )
}