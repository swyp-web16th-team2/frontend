import { useEffect, useEffectEvent } from "react"
import { io } from "socket.io-client"

type MeetingUpdate = {
    spaceId: string
    meetingId: string
    trigger: "input_updated" | "voting_started" | "ballot_updated" | "voting_closed" | "place_confirmed"
}

export function useMeetingSubscription(
    roomId: string | undefined,
    meetingId: string | undefined,
    refresh: () => void,
    handleUpdate: (trigger: MeetingUpdate["trigger"]) => void,
) {
    const onSubscribed = useEffectEvent(refresh)
    const onUpdate = useEffectEvent(handleUpdate)

    useEffect(() => {
        if (!roomId || !meetingId) return
        const socket = io(import.meta.env.VITE_LETTER_SHARED_SOCKET_URL, {
            path: "/socket.io",
            transports: ["websocket", "polling"],
            withCredentials: true,
        })
        let active = true
        socket.on("connect", () => {
            socket.emit("meeting:collecting:subscribe", roomId, (ack: { subscribed: boolean }) => {
                if (!active) return
                if (!ack?.subscribed) console.warn("meeting:collecting:subscribe 실패:", roomId)
                // 구독 전 또는 연결이 끊긴 동안 놓친 변경을 복구한다.
                onSubscribed()
            })
        })
        socket.on("meeting:collecting:updated", (event: MeetingUpdate) => {
            if (active && event.spaceId === roomId && event.meetingId === meetingId) onUpdate(event.trigger)
        })
        return () => {
            active = false
            socket.off("connect")
            socket.off("meeting:collecting:updated")
            socket.disconnect()
        }
    }, [roomId, meetingId])
}
