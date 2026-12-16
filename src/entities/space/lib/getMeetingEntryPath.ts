import { queryclient } from "@/app/provider/QueryProvider";

interface MeetingRouteTarget {
    id: string;
    status: SPACE_STATUS;
    isVotingCompleted?: boolean;
    myInput?: {
        startingPointCompleted: boolean;
        tasteCompleted: boolean;
        placeProposalCompleted: boolean;
    };
}

/** 모임 진행 상태와 입력 완료 여부에 따라 진입할 화면 경로를 결정한다. */
export function getMeetingEntryPath(
    roomId: string,
    meeting: MeetingRouteTarget,
    isHost = false,
): string {
    if (meeting.status === "VOTE_CLOSED") {
        return isHost
            ? `/space/voting/${roomId}/result/${meeting.id}/confirm`
            : `/space/voting/${roomId}/result/${meeting.id}/wating`;
    }

    if (
        meeting.isVotingCompleted ||
        meeting.status === "CONFIRMED" ||
        meeting.status === "ENDED"
    ) {
        return `/space/room/${roomId}/${meeting.id}`;
    }

    if (meeting.status === "VOTING") {
        return `/space/voting/${roomId}/entrance/${meeting.id}`;
    }

    const hasCompletedInput =
        meeting.myInput !== undefined &&
        Object.values(meeting.myInput).every(Boolean);

    return hasCompletedInput
        ? `/space/voting/${roomId}/wating`
        : `/space/invitation/${roomId}/form/mytaste`;
}

/** 프로필 생성·로그인 직후 이전 세션/공간 캐시를 비워 최신 상태가 조회되게 한다. */
export function clearSpaceEntryQueries(roomId: string): void {
    queryclient.removeQueries({
        queryKey: [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId],
    });
    queryclient.removeQueries({
        queryKey: [import.meta.env.VITE_SPACE_QUERY_KEY, roomId],
    });
}
