import { SvgTimeBrand } from "@/shared/icon/svg.time";

export const TasteInputTimer = ({ hours, minutes }: { hours: string; minutes?: string }) => (
    <p className="flex items-center gap-[10px] w-full h-[48px] px-[16px] text-text-brand text-body bg-brand50 rounded-[8px]">
        <SvgTimeBrand/>
        취향 입력 종료까지 {hours}시간 {minutes}분 남았어요
    </p>
);
