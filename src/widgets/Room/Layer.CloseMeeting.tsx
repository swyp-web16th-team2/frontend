import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

import { useIndexedDBHook } from "@/entities/space/hooks/useIndexedDBHook"
import { SvgCalrendarDefault2 } from "@/shared/icon/svg.calendar"

export const LayerCloseMeeting = () => {

    const { roomId, meetingId } = useParams()
    const { GetSpaceMeetingHistory } = useIndexedDBHook();

    const { data } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "home", "close"],
        queryFn : () => GetSpaceMeetingHistory(roomId as string, meetingId as string)
    })

    return (
        <section className="flex flex-col justify-center items-center h-full text-center">
            <SvgCalrendarDefault2/>
            <h2 className="my-[24px_8px] text-title-b">리더가 약속을 종료했어요</h2>
            <p className="text-text-secondary text-body">
                {data?.meetingName} 약속은 즐거우셨나요?<br/>
                멤버들과 새로운 약속을 만들어 보세요!
            </p>
        </section>
    )
}