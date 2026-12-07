import { useEffect, useState } from "react";

import { CalcRemainingTime } from "../util/calcRemainingTime";

import { SvgTimeBrand } from "@/shared/icon/svg.time";

interface VOTING_TIMER {
    /** 투표 종료 날짜 */
    date : string
}

export const VotingTimer = ({ date } : VOTING_TIMER) => {

    const [ remainingTime, SetRemainingTime ] = useState(CalcRemainingTime(date));

    useEffect(() => {
        SetRemainingTime(CalcRemainingTime(date));

        const timer = setInterval(() => {
            SetRemainingTime(CalcRemainingTime(date));
        }, 1000);

        return () => clearInterval(timer);
    }, [date]);

    return (
        <p className="flex items-center gap-[10px] w-full h-[48px] px-[16px] text-text-brand text-body bg-brand50 rounded-[8px]">
            <SvgTimeBrand/>
            취향 입력 종료까지 {remainingTime.hours}시간 {remainingTime.minutes}분 남았어요
        </p>
    )
}