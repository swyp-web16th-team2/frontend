import { useQuery } from "@tanstack/react-query"
import { Link, useParams } from "react-router-dom"

import { useIndexedDBHook } from "@/entities/space/hooks/useIndexedDBHook"
import { Button } from "@/shared/ui/Button"

export const LayerMember = () => {

    const { roomId, meetingId } = useParams()
    const { GetSpaceMeetingHistory } = useIndexedDBHook();

    const { data } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "home", "close"],
        queryFn : () => GetSpaceMeetingHistory(roomId as string, meetingId as string)
    })

    return (
        <>
            <h2 className="my-[24px_8px] text-title-b">리더가 약속을 종료했어요</h2>
            <p className="text-text-secondary text-body">
                {data?.meetingName} 약속은 즐거우셨나요?<br/>
                멤버들과 새로운 약속을 만들어 보세요!
            </p>
        </>
    )
}

export const LayerHost = () => {

    const { roomId, meetingId } = useParams();

    return (
        <>
            <h2 className="my-[24px_8px] text-title-b">아직 예정된 약속이 없어요</h2>
            <p className="text-text-secondary text-body">
                다음은 어디서 만나면 좋을까요? <br/>
                다음 약속 장소가 확정되면 확인할 수 있어요!
            </p>
            <Button data-ga-button="새 약속 만들기" className="w-[112px] mt-[24px] border-border-default" as={Link} to={`/space/room/${roomId}/${meetingId}/create`} >새 약속 만들기</Button>
        </>
    )
}

export const LayerMapMamber = () => {
    return (
        <>
            <h2 className="my-[24px_8px] text-title-b">지도에 표시할 약속이 없어요</h2>
            <p className="text-text-secondary text-body">
                약속 장소가 정해지면 주변 혼잡도와 <br/>
                도로통제 정보를 확인할 수 있어요!
            </p>
        </>
    )
}

export const LayerMapHost = () => {
    const { roomId, meetingId } = useParams();

    return (
        <>
            <h2 className="my-[24px_8px] text-title-b">지도에 표시할 약속이 없어요</h2>
            <p className="text-text-secondary text-body">
                약속 장소가 정해지면 주변 혼잡도와 <br/>
                도로통제 정보를 확인할 수 있어요!
            </p>
            <Button data-ga-button="새 약속 만들기" className="w-[112px] mt-[24px] border-border-default" as={Link} to={`/space/room/${roomId}/${meetingId}/create`} >새 약속 만들기</Button>
        </>
    )
}