import { MeetingCloseError } from "@/shared/util/submitError"
import { API_GET_MY_PROFILE } from "@/entities/profile/api/api.get.my.profile";
import { useMutation } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { API_POST_SPACE_MEETING_CLOSE } from "../api/api.post.space.meeting.close";

export const useMutationMeeting = () => {
    
    const { roomId, meetingId } = useParams();

    const { mutateAsync : CloseMeeting, isPending } = useMutation({
        mutationKey : [import.meta.env.VITE_SPACE_QUERY_KEY, "home", roomId],
        mutationFn: async (meeting: ITEM.HOME, context) => {
            if (!meeting.isHost || !meeting.canEnd || meeting.spaceId !== roomId || meeting.meetingId !== meetingId) {
                throw new MeetingCloseError("현재 약속을 종료할 수 없어요.");
            }
            // 다른 탭에서 로그인한 프로필이 바뀌었을 수 있어 종료 직전에 현재 세션을 확인한다.
            const current = await API_GET_MY_PROFILE();
            if (current.profile.spaceId === roomId) {
                context.client.setQueryData([import.meta.env.VITE_PROFILE_QUERY_KEY, roomId], current);
            }
            if (!current.profile.isHost || current.profile.spaceId !== roomId ||
                current.meeting?.id !== meetingId || current.meeting.status !== "CONFIRMED") {
                throw new MeetingCloseError("현재 약속의 모임장만 종료할 수 있어요.");
            }
            return API_POST_SPACE_MEETING_CLOSE(roomId, meetingId);
        },
        async onSuccess(result, meeting, _, context) {
            const closed = { ...meeting, ...result, canEnd: false };

            await Promise.all([
                context.client.setQueryData([import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "home"], closed),
                context.client.refetchQueries({queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "history"]})
            ])
        },
    })

    return {
        CloseMeeting,
        isPending
    }
}
