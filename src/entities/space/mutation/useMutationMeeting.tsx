import { useMutation } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { API_POST_SPACE_MEETING_CLOSE } from "../api/api.post.space.meeting.close";
import { AddSpaceMeetingHistory } from "../lib/spaceMeetingHistory";

export const useMutationMeeting = () => {
    
    const { roomId, meetingId } = useParams();

    const { mutateAsync : CloseMeeting, isPending } = useMutation({
        mutationKey : [import.meta.env.VITE_SPACE_QUERY_KEY, "home", roomId],
        mutationFn : (meeting: ITEM.HOME) => API_POST_SPACE_MEETING_CLOSE(meeting.spaceId, meeting.meetingId),
        async onSuccess(result, meeting, _, context) {
            const closed = { ...meeting, ...result, canEnd: false };
            await AddSpaceMeetingHistory(closed);
            context.client.setQueryData([import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "home"], closed);
        },
    })

    return {
        CloseMeeting,
        isPending
    }
}
