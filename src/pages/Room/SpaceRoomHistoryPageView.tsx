import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

import { useSpaceHistoryHook } from "@/entities/space/hooks/useSpaceHistoryHook"
import { SvgCalrendarDefault2 } from "@/shared/icon/svg.calendar"
import { Button } from "@/shared/ui/Button"
import { LoadingView } from "@/shared/ui/LoadingView"

import character from "@/assets/character-bag-right-color.png"
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error"

type SpaceMeeting = API_SUCCESS.API_GET_SPACE_HISTORY["items"][number]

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
        .filter(({ endedAt }) => endedAt === null || Date.parse(endedAt) < today)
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
    const { history, isLoading } = useSpaceHistoryHook()
    const [today, setToday] = useState(todayStart)

    useEffect(() => {
        const timer = window.setTimeout(() => setToday(todayStart()), today + dayMs - Date.now())
        return () => window.clearTimeout(timer)
    }, [today])

    const meetings = history?.items ?? []
    const groups = groupMeetingsByMonth(meetings, today)
    const pending = meetings.some(({ endedAt }) => endedAt && Date.parse(endedAt) >= today)
    const latestMeetingId = groups.values().next().value?.cards[0].meeting.meetingId

    return (
        <div className="flex h-full flex-col">
            <h1 className="relative h-[48px] shrink-0 text-center text-section leading-[48px]">히스토리

                <ButtonReportError className="absolute top-1/2 right-0 -translate-y-1/2"/>
            </h1>
            {
                isLoading && <LoadingView img={character} title="지난 약속을 찾고 있어요!" contents={`멤버들과 함께한 추억을 확인할 때 까지\n잠시만 기다려주세요!`} />
            }
            
            <section className="min-h-0 flex-1 space-y-[20px] overflow-y-auto py-[20px]">
                <h2 className="sr-only">약속 리스트</h2>
                {
                    !isLoading && groups.size === 0 &&
                    <article className="flex flex-col justify-center items-center h-full text-center">
                        <SvgCalrendarDefault2/>
                        <h2 className="my-[24px_8px] text-title-b">{pending ? "내일부터 약속을 확인할 수 있어요" : "아직 종료된 약속이 없어요"}</h2>
                        <p className="text-text-secondary text-body">
                            약속이 종료된 다음 날부터 <br/>
                            함께한 멤버와 장소를 확인할 수 있어요!
                        </p>
                        <Button data-ga-button="이번 약속 확인하기" as={Link} to={`/space/room/${roomId}/${meetingId}`} className="mt-[24px] px-[16px] border-border-default">이번 약속 확인하기</Button>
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
                                    <h4 className="mt-[4px] break-words text-title-m">{meeting.name}</h4>
                                    <p className="mt-[32px] break-words text-section text-text-secondary">
                                        {time}{meeting.confirmedPlace?.name && ` ${meeting.confirmedPlace.name}에서`}
                                    </p>
                                    <div className="flex items-center justify-between text-label">
                                        <time
                                            dateTime={meeting.scheduledAt}
                                            className="size-[36px] rounded-[8px] bg-bg-surface text-center leading-[36px] text-gray700"
                                        >
                                            {day}일
                                        </time>
                                        <p className="text-text-secondary">{meeting.participantCount}명 참여</p>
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
