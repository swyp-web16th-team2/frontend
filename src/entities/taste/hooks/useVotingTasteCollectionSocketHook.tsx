import { useCallback, useEffect, useRef } from "react"
import { useParams } from "react-router-dom"
import { useVotingTasteCollectionHook } from "./useVotingTasteCollectionHook"
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook"
import { useMeetingSubscription } from "@/entities/space/hooks/useMeetingSubscription"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"

export const useVotingTasteCollectionSocketHook = () => {
    const { roomId } = useParams()
    const { spaceInquery } = useSpaceInqueryHook()
    const meetingId = spaceInquery?.meeting.id
    const { tasteCollection, RefetchTastesCollection } = useVotingTasteCollectionHook()
    const { navigation } = useNavigateHook()
    const entered = useRef<string | null>(null)

    const enterVoting = useCallback(() => {
        if (!roomId || !meetingId || entered.current === meetingId) return
        entered.current = meetingId
        navigation(`/space/voting/${roomId}/entrance/${meetingId}`)
    }, [roomId, meetingId, navigation])

    useMeetingSubscription(roomId, meetingId, RefetchTastesCollection, trigger => {
        if (trigger === "input_updated") RefetchTastesCollection()
        if (trigger === "voting_started") enterVoting()
    })

    useEffect(() => {
        if (tasteCollection?.meetingId === meetingId && tasteCollection?.meetingStatus === "VOTING") enterVoting()
    }, [tasteCollection, meetingId, enterVoting])
}
