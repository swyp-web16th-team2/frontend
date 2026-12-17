import { useEffect } from "react";

import { useTimerHook } from "@/shared/hooks/useTimerHook";
import { SvgTimeBrand } from "@/shared/icon/svg.time";

type TasteInputTimerProps = {
    deadline: string;
    onExpire: (deadline: string) => void;
};

export const TasteInputTimer = ({ deadline, onExpire }: TasteInputTimerProps) => {
    const { hours, minutes, expired } = useTimerHook(deadline, "hh-mm");

    useEffect(() => {
        if (expired) onExpire(deadline);
    }, [expired, deadline, onExpire]);

    return (
        <p className="flex items-center gap-[10px] w-full h-[48px] px-[16px] text-text-brand text-body bg-brand50 rounded-[8px]">
            <SvgTimeBrand/>
            취향 입력 종료까지 {hours}시간 {minutes}분 남았어요
        </p>
    );
};
