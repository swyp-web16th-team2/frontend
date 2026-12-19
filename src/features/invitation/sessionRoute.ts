import type { QueryClient } from "@tanstack/react-query"

type SessionMeeting = Pick<ITEM.METTING, "id" | "status" | "myInput" | "myVoteCompleted">

export function sessionRoute(roomId: string, meeting: SessionMeeting, role: "new" | "host" | "member") {
    const voting = `/space/voting/${roomId}`
    const result = `${voting}/result/${meeting.id}`
    const home = `/space/room/${roomId}/${meeting.id}`
    switch (meeting.status) {
        case "COLLECTING":
            return role !== "new" && Object.values(meeting.myInput).every(Boolean)
                ? `${voting}/wating`
                : `/space/invitation/${roomId}/form/mytaste`
        case "VOTING":
            return meeting.myVoteCompleted ? `${result}/wating` : `${voting}/entrance/${meeting.id}`
        case "VOTE_CLOSED":
            if (role === "new") return home
            return role === "host" ? `${result}/confirm` : `${result}/wating`
        case "CONFIRMED":
        case "ENDED":
            return home
    }
}

// 프로필 전환 시 이전 사용자의 권한과 투표 내역이 남지 않도록 이 방의 캐시만 갱신한다.
export async function refreshSession(client: QueryClient, roomId: string) {
    await Promise.all([
        import.meta.env.VITE_PROFILE_QUERY_KEY,
        import.meta.env.VITE_SPACE_QUERY_KEY,
        import.meta.env.VITE_SPACE_PROFILES_QUERY_KEY,
    ].map(async key => {
        const queryKey = [key, roomId]
        await client.cancelQueries({ queryKey })
        client.removeQueries({ queryKey, type: "inactive" })
        await client.invalidateQueries({ queryKey })
    }))
}
