import { FormatShortPromiseSchedule } from "@/entities/space/util/formatShortPromiseSchedule"

import { SvgSiren2 } from "@/shared/icon/svg.siren";
import { useSpaceHomeHook } from "@/entities/space/hooks/useSpaceHomeHook";

export const SectionSpaceInfo = () => {

    const { roomInfo } = useSpaceHomeHook();

    return (
        <section>
            <h2 className="text-title-b">
                이번 {roomInfo?.meetingName} <br/>
                약속 장소는 바로 여기에요!
            </h2>
            <article className="flex flex-col min-h-[187px] mt-[24px] p-[20px] bg-brand50 rounded-[16px]">
                <h2 className="order-3 text-title-m break-keep">{roomInfo?.confirmedPlace?.name} 에서 만나!</h2>
                <p className="order-2 mt-[32px] text-text-secondary text-section">{FormatShortPromiseSchedule(roomInfo?.scheduledAt??"")}</p>
                <div className="order-1 flex justify-between items-center">
                    <div className="flex justify-center items-center size-[48px] bg-bg-surface rounded-[8px]">
                        <SvgSiren2/>
                    </div>
                    <span className="text-text-secondary text-section">{roomInfo?.memberCount}명 참여</span>
                </div>
            </article>
        </section>
    )
}