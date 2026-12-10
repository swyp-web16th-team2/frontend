import { SvgTimeBrand } from "@/shared/icon/svg.time";
import { useTimerHook } from "@/shared/hooks/useTimerHook";

interface TASTE_INPUT_TIMER {
    /** 투표 종료 날짜 */
    date : string
}

export const TasteInputTimer = ({ date } : TASTE_INPUT_TIMER) => {

    const { hours, minutes } = useTimerHook(date, "hh-mm");

    return (
        <p className="flex items-center gap-[10px] w-full h-[48px] px-[16px] text-text-brand text-body bg-brand50 rounded-[8px]">
            <SvgTimeBrand/>
            취향 입력 종료까지 {hours}시간 {minutes}분 남았어요
        </p>
    )
}
