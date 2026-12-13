import { useMutation } from "@tanstack/react-query"
import { API_PATCH_MY_PROFILE } from "../api/api.patch.my.profile"
import { useParams } from "react-router-dom"

export const usePatchProfileMutation = () => {

    const { roomId } = useParams();

    const { mutateAsync : EditMyProfile, isPending } = useMutation({
        mutationKey : [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId, "patch"],
        mutationFn : (params : PARAMS.API_PATCH_MY_PROFILE) => API_PATCH_MY_PROFILE(params),
        onSuccess(data, _, __, context) {
            context.client.setQueryData([import.meta.env.VITE_PROFILE_QUERY_KEY, roomId],data);
        },
    })

    return {
        EditMyProfile,
        isPending
    }
}