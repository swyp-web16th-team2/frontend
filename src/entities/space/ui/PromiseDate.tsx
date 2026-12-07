import { FormatPromiseSchedule } from "@/entities/space/util/formatPromiseSchedule";
import { SvgCalrendarDefault } from "@/shared/icon/svg.calendar";

export const PromiseDate = ({ date } : { date : string }) => {
    return (
        <p className="flex items-center gap-[10px] text-text-secondary text-body">
            <SvgCalrendarDefault/>
            { FormatPromiseSchedule(date) }
        </p>
    )
}