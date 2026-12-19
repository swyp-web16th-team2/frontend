import { useCallback, useEffect, useRef } from "react"
import { useParams } from "react-router-dom"
import { useVotingCandidatesHook } from "./useVotingCandidatesHook"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"
import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook"
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook"
import { useMeetingSubscription } from "@/entities/space/hooks/useMeetingSubscription"

export const useVotingCompleteSocketHook = (onBallot = false) => {
    const { roomId, meetingId } = useParams()
    const { navigation } = useNavigateHook()
    const { me } = useMyProfileHook()
    const { spaceInquery } = useSpaceInqueryHook()
    const meeting = spaceInquery?.meeting
    const spaceStatus = meeting?.id === meetingId ? meeting?.status : undefined
    const isHost = me?.profile.isHost
    const { RefetchCandidates, meetingStatus } = useVotingCandidatesHook()
    const destination = useRef<string | null>(null)

    const showResult = useCallback((status: SPACE_STATUS) => {
        if (!roomId || !meetingId || isHost === undefined) return
        const base = `/space/voting/${roomId}/result/${meetingId}`
        let path: string
        if (status === "VOTE_CLOSED" && isHost) path = `${base}/confirm`
        else if (status === "CONFIRMED" && !isHost) path = `${base}/complete`
        else if (onBallot && status === "VOTE_CLOSED") path = `${base}/wating`
        else if (onBallot && (status === "CONFIRMED" || status === "ENDED")) path = `/space/room/${roomId}/${meetingId}`
        else return
        if (destination.current === path) return
        destination.current = path
        if (onBallot) navigation(path, { replace: true })
        else navigation(path)
    }, [isHost, roomId, meetingId, navigation, onBallot])

    useMeetingSubscription(roomId, meetingId, RefetchCandidates, trigger => {
        if (onBallot && trigger === "ballot_updated") return
        RefetchCandidates()
        if (trigger === "voting_closed") showResult("VOTE_CLOSED")
        if (trigger === "place_confirmed") showResult("CONFIRMED")
    })

    useEffect(() => {
        // 새로고침 직후 두 조회의 응답 순서가 달라도 이미 확정한 장소를 우선한다.
        const statuses = [meetingStatus, spaceStatus]
        if (statuses.includes("ENDED")) showResult("ENDED")
        else if (statuses.includes("CONFIRMED")) showResult("CONFIRMED")
        else if (statuses.includes("VOTE_CLOSED")) showResult("VOTE_CLOSED")
    }, [meetingStatus, spaceStatus, showResult])

    return () => showResult("VOTE_CLOSED")
}
