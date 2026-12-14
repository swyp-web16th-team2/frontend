import { useMutation } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { API_POST_SPACE_MEETING_CLOSE } from "../api/api.post.space.meeting.close";

export const useMutationMeeting = () => {
    
    const { roomId } = useParams();

    const { mutateAsync : CloseMeeting, isPending } = useMutation({
        mutationKey : [import.meta.env.VITE_SPACE_QUERY_KEY, "home", roomId],
        mutationFn : (meetingId : string) => API_POST_SPACE_MEETING_CLOSE(roomId as string, meetingId)
    })

    return {
        CloseMeeting,
        isPending
    }
}