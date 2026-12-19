import { useEffect, useState } from "react";

import { FormatShortPromiseSchedule } from "@/entities/space/lib/formatShortPromiseSchedule"

import { SvgSiren2 } from "@/shared/icon/svg.siren";
import { useSpaceHomeHook } from "@/entities/space/hooks/useSpaceHomeHook";
import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";
import { BtnMeetingClose } from "@/features/meeting-management/BtnMeetingClose";

const meetingDateFormatter = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

function SpaceInfoHeading({ roomInfo, canEnd }: { roomInfo: ITEM.HOME; canEnd: boolean }) {
    const visitKey = `space-room:visited:${roomInfo.meetingId}`;
    const [isFirstVisit] = useState(() => localStorage.getItem(visitKey) === null);

    useEffect(() => {
        localStorage.setItem(visitKey, "true");
    }, [visitKey]);

    if (canEnd) {
        return (
            <h2 className="text-title-b">
                즐거운 시간을 보내셨나요?<br/>
                잊지 말고 약속을 종료해 주세요!
            </h2>
        );
    }

    const scheduledAt = Date.parse(roomInfo.scheduledAt);
    const meetingDate = Number.isFinite(scheduledAt) ? meetingDateFormatter.format(scheduledAt) : "";
    const today = meetingDateFormatter.format(new Date());

    if (!roomInfo.isHost && !isFirstVisit && meetingDate && meetingDate < today) {
        return (
            <h2 className="text-title-b">
                {roomInfo.meetingName} 멤버들과<br/>
                즐거운 시간 보내셨나요?
            </h2>
        );
    }

    const isMeetingDay = !isFirstVisit && meetingDate === today;
    const showCountdown = !isFirstVisit && meetingDate > today && roomInfo.dDay > 0;

    return (
        <h2 className="text-title-b">
            {isMeetingDay ? `${roomInfo.meetingName} 멤버 모두` : `이번 ${roomInfo.meetingName}`} <br/>
            {isMeetingDay && "즐거운 시간 보내세요!"}
            {showCountdown && `약속까지 ${roomInfo.dDay}일 남았어요!`}
            {!isMeetingDay && !showCountdown && "약속 장소는 바로 여기에요!"}
        </h2>
    );
}

export const SectionSpaceInfo = () => {

    const { roomInfo } = useSpaceHomeHook();

    const { me } = useMyProfileHook();

    if (!roomInfo) return null;
    const canEnd = roomInfo.isHost && roomInfo.canEnd && me?.profile.isHost === true && me.profile.spaceId === roomInfo.spaceId;
    
    return (
        <section>
            <SpaceInfoHeading key={roomInfo.meetingId} roomInfo={roomInfo} canEnd={canEnd}/>
            <article className="flex flex-col min-h-[187px] mt-[24px] p-[20px] bg-brand50 rounded-[16px]">
                <h2 className="order-3 text-title-m break-keep">{roomInfo?.confirmedPlace?.name} 에서 만나!</h2>
                <p className="order-2 mt-[32px] text-text-secondary text-section">{FormatShortPromiseSchedule(roomInfo?.scheduledAt??"")}</p>
                <div className="order-1 flex justify-between items-center">
                    <div className="flex justify-center items-center size-[48px] bg-bg-surface rounded-[8px]">
                        <SvgSiren2/>
                    </div>
                    <span className="text-text-secondary text-section">{roomInfo?.memberCount}명 참여</span>
                </div>
                {canEnd && (
                    <div className="order-4 w-full mt-[20px]">
                        <BtnMeetingClose/>
                    </div>
                )}
            </article>
        </section>
    )
}
