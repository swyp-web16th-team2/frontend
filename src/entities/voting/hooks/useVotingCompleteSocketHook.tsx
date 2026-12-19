import { useCallback, useEffect, useRef } from "react"
import { useParams } from "react-router-dom"
import { useVotingCandidatesHook } from "./useVotingCandidatesHook"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"
import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook"
import { useMeetingSubscription } from "@/entities/space/hooks/useMeetingSubscription"

export const useVotingCompleteSocketHook = () => {
    const { roomId, meetingId } = useParams()
    const { navigation } = useNavigateHook()
    const { me } = useMyProfileHook()
    const isHost = me?.profile.isHost
    const { RefetchCandidates, meetingStatus } = useVotingCandidatesHook()
    const destination = useRef<string | null>(null)

    const showResult = useCallback((status: SPACE_STATUS) => {
        if (!roomId || !meetingId || isHost === undefined) return
        const base = `/space/voting/${roomId}/result/${meetingId}`
        let path: string
        if (status === "VOTE_CLOSED" && isHost) path = `${base}/confirm`
        else if (status === "CONFIRMED" && !isHost) path = `${base}/complete`
        else return
        if (destination.current === path) return
        destination.current = path
        navigation(path)
    }, [isHost, roomId, meetingId, navigation])

    useMeetingSubscription(roomId, meetingId, RefetchCandidates, trigger => {
        RefetchCandidates()
        if (trigger === "voting_closed") showResult("VOTE_CLOSED")
        if (trigger === "place_confirmed") showResult("CONFIRMED")
    })

    useEffect(() => {
        if (meetingStatus) showResult(meetingStatus)
    }, [meetingStatus, showResult])

    return () => showResult("VOTE_CLOSED")
}
