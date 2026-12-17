import { useMutation } from "@tanstack/react-query"

import { useParams } from "react-router-dom"
import { API_PATCH_SPACE } from "../api/api.patch.space";

export const usePatchSpaceMeetingMutation = () => {

    const { roomId, meetingId } = useParams();

    const { mutateAsync : EditSpaceMeeting, isPending } = useMutation({
        mutationKey : [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId, "patch"],
        mutationFn : (params : PARAMS.API_PATCH_SPACE) => API_PATCH_SPACE(roomId as string, params),
        onSuccess(data, _, __, context) {

            Promise.all([
                context.client.setQueryData<API_SUCCESS.API_GET_PROFILE>([import.meta.env.VITE_PROFILE_QUERY_KEY, roomId], prev => {
                    if(!prev) return undefined

                    prev.space.name = data.spaceName;
                    prev.meeting.name = data.meeting.name;
                    prev.meeting.scheduledAt = data.meeting.scheduledAt;

                    return {
                        ...prev,
                        space : {
                            ...prev.space,
                            name : data.spaceName,
                        },
                        meeting : {
                            ...prev.meeting,
                            name : data.meeting.name,
                            scheduledAt : data.meeting.scheduledAt
                        }
                    }
                }),
                context.client.setQueryData<API_SUCCESS.API_GET_SPACE_HOME>([import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "home"], prev => {
                    
                    if(!prev) return undefined;

                    return {
                        ...prev,
                        meetingName : data.meeting.name,
                        scheduledAt : data.meeting.scheduledAt,
                        spaceName : data.spaceName,

                    }
                })
            ])
        },
    })

    return {
        EditSpaceMeeting,
        isPending
    }
}
