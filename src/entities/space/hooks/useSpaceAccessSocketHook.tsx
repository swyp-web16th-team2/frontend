import { createContext, useContext, useEffect, useEffectEvent, useState } from "react"
import { useParams } from "react-router-dom"
import { Fetch, io } from "socket.io-client"

type Presence = { spaceId: string, onlineProfileIds: string[] }
type Subscription = { subscribed: false } | ({ subscribed: true } & Presence)

export const OnlineProfilesContext = createContext<ReadonlySet<string>>(new Set())

export function useOnlineProfiles() {
    return useContext(OnlineProfilesContext)
}

type PresenceOptions =
    | { profileId: string | null, onPresence?: never }
    | { profileId: "guest", onPresence: (ids: string[]) => void }

export function useSpaceAccessSocketHook({ profileId, onPresence }: PresenceOptions) {
    const notify = useEffectEvent((ids: string[]) => onPresence?.(ids))
    const { roomId } = useParams()
    const [presence, setPresence] = useState<Presence>()

    useEffect(() => {
        if (!roomId || profileId === null) return

        const socket = io(import.meta.env.VITE_LETTER_SHARED_SOCKET_URL, {
            path: "/api/socket.io",
            // 프로필 선택 화면은 이전 세션 쿠키 없이 목록만 구독한다.
            // Fetch는 credentials: "omit"을 사용하며 WebSocket 전환도 막는다.
            ...(profileId === "guest"
                ? { transports: [Fetch], upgrade: false, withCredentials: false, forceNew: true }
                : { withCredentials: true }),
        })

        // 재연결 전의 응답이나 최신 목록보다 늦게 도착한 구독 응답은 무시한다.
        let revision = 0
        function clear() {
            revision++
            setPresence(undefined)
        }
        function apply(update: Presence) {
            setPresence(update)
            notify(update.onlineProfileIds)
        }

        socket.on("connect", () => {
            const request = ++revision
            socket.emit("space:presence:subscribe", roomId, (ack: Subscription) => {
                if (request !== revision) return
                if (ack?.subscribed && ack.spaceId === roomId) apply(ack)
                else clear()
            })
        })
        socket.on("space:presence:updated", (update: Presence) => {
            if (update.spaceId !== roomId) return
            revision++
            apply(update)
        })
        socket.on("disconnect", clear)

        function handlePageHide() {
            socket.disconnect()
        }
        function handlePageShow(event: PageTransitionEvent) {
            // 뒤로/앞으로 가기 캐시에서 복원되면 effect가 다시 실행되지 않는다.
            if (event.persisted) socket.connect()
        }
        window.addEventListener("pagehide", handlePageHide)
        window.addEventListener("pageshow", handlePageShow)

        return () => {
            window.removeEventListener("pagehide", handlePageHide)
            window.removeEventListener("pageshow", handlePageShow)
            socket.off()
            socket.disconnect()
            clear()
        }
    }, [roomId, profileId])

    return new Set(presence?.spaceId === roomId ? presence?.onlineProfileIds : [])
}
