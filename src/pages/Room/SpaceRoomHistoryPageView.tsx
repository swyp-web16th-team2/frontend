import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

import { useIndexedDBHook } from "@/entities/space/hooks/useIndexedDBHook"
import type { SpaceMeeting } from "@/entities/space/lib/spaceMeetingHistory"
import { SvgCalrendarDefault2 } from "@/shared/icon/svg.calendar"
import { Button } from "@/shared/ui/Button"

type HistoryResult = { roomId: string; meetings: SpaceMeeting[] | null }

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
    day: "numeric",
})

const timeFormatter = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
})

const dayMs = 86_400_000
const koreaOffset = 9 * 60 * 60 * 1000

function todayStart() {
    return Math.floor((Date.now() + koreaOffset) / dayMs) * dayMs - koreaOffset
}

function groupMeetingsByMonth(meetings: SpaceMeeting[], today: number) {
    const sortedMeetings = meetings
        .filter(({ status, endedAt }) => status === "ENDED" && (endedAt === null || Date.parse(endedAt) < today))
        .map((meeting) => ({ meeting, timestamp: Date.parse(meeting.scheduledAt) }))
        .filter(({ timestamp }) => Number.isFinite(timestamp))
        .sort((a, b) => b.timestamp - a.timestamp)

    type MeetingCard = { meeting: SpaceMeeting; day: string; time: string }
    const groups = new Map<string, { year: string; month: string; cards: MeetingCard[] }>()

    for (const { meeting, timestamp } of sortedMeetings) {
        const parts = dateFormatter.formatToParts(timestamp)
        const year = parts.find(({ type }) => type === "year")!.value
        const month = parts.find(({ type }) => type === "month")!.value
        const day = parts.find(({ type }) => type === "day")!.value
        const key = `${year}-${month}`
        const group = groups.get(key) ?? { year, month, cards: [] }
        group.cards.push({ meeting, day, time: timeFormatter.format(timestamp) })
        groups.set(key, group)
    }

    return groups
}

const SpaceRoomHistoryPageView = () => {
    const { roomId, meetingId } = useParams()
    const { GetSpaceMeetingHistory } = useIndexedDBHook()
    const [result, setResult] = useState<HistoryResult>()
    const [today, setToday] = useState(todayStart)

    useEffect(() => {
        const timer = window.setTimeout(() => setToday(todayStart()), today + dayMs - Date.now())
        return () => window.clearTimeout(timer)
    }, [today])

    useEffect(() => {
        if (!roomId) return

        let cancelled = false
        GetSpaceMeetingHistory(roomId).then(
            (meetings) => {
                if (!cancelled) setResult({ roomId, meetings })
            },
            () => {
                if (!cancelled) setResult({ roomId, meetings: null })
            },
        )

        return () => { cancelled = true }
    }, [roomId, GetSpaceMeetingHistory])

    const meetings = result?.roomId === roomId ? result?.meetings : undefined
    const groups = groupMeetingsByMonth(meetings ?? [], today)
    const pending = meetings?.some(({ endedAt }) => endedAt && Date.parse(endedAt) >= today)
    const latestMeetingId = groups.values().next().value?.cards[0].meeting.meetingId

    return (
        <div className="flex h-full flex-col">
            <h1 className="h-[48px] shrink-0 text-center text-section leading-[48px]">히스토리</h1>
            
            <section className="min-h-0 flex-1 space-y-[20px] overflow-y-auto py-[20px]">
                <h2 className="sr-only">약속 리스트</h2>
                {
                    groups.size === 0 &&
                    <article className="flex flex-col justify-center items-center h-full text-center">
                        <SvgCalrendarDefault2/>
                        <h2 className="my-[24px_8px] text-title-b">{pending ? "내일부터 약속을 확인할 수 있어요" : "아직 종료된 약속이 없어요"}</h2>
                        <p className="text-text-secondary text-body">
                            약속이 종료된 다음 날부터 <br/>
                            함께한 멤버와 장소를 확인할 수 있어요!
                        </p>
                        <Button as={Link} to={`/space/room/${roomId}/${meetingId}`} className="mt-[24px] px-[16px] border-border-default">이번 약속 확인하기</Button>
                    </article>
                }
                
                {Array.from(groups, ([key, { year, month, cards }]) => (
                    <section key={key} aria-label={`${year}년 ${month}월`}>
                        <h3 className="mb-[8px] inline-flex w-[26px] flex-col items-center">
                            <span className="text-caption text-text-secondary">{year}</span>
                            <span className="text-sub-title">{month}</span>
                        </h3>
                        <div className="ml-[12px] space-y-[4px] border-l border-dotted border-border-default pl-[19px]">
                            {cards.map(({ meeting, day, time }) => (
                                <article
                                    key={meeting.meetingId}
                                    className={`flex flex-col-reverse rounded-[16px] p-[20px] ${
                                        meeting.meetingId === latestMeetingId ? "bg-bg-selected" : "bg-bg-canvas"
                                    }`}
                                >
                                    <h4 className="mt-[4px] break-words text-title-m">{meeting.meetingName}</h4>
                                    <p className="mt-[32px] break-words text-section text-text-secondary">
                                        {time}{meeting.placeName && ` ${meeting.placeName}에서`}
                                    </p>
                                    <div className="flex items-center justify-between text-label">
                                        <time
                                            dateTime={meeting.scheduledAt}
                                            className="size-[36px] rounded-[8px] bg-bg-surface text-center leading-[36px] text-gray700"
                                        >
                                            {day}일
                                        </time>
                                        <p className="text-text-secondary">{meeting.memberCount}명 참여</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                ))}
            </section>
        </div>
    )
}

export default SpaceRoomHistoryPageView
