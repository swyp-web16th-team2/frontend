import { useMutation } from "@tanstack/react-query"
import { HTTPError } from "ky";

import { API_POST_SPACE_CREATE } from "../api/api.post.create.space";
import { API_POST_INVITATION_PROFILE } from "../../profile/api/api.post.invitation.profile";
import { useParams } from "react-router-dom";

export const useSpaceMutation = () => {

    const { roomId } = useParams();

    const key = import.meta.env.VITE_SPACE_QUERY_KEY;

    // const profileQueryKey = import.meta.env.VITE_PROFILE_QUERY_KEY;

    const { mutateAsync : CreateSpace } = useMutation({
        mutationKey : [key, "create"],
        mutationFn : (param : PARAMS.API_POST_SPACE_CREATE) => API_POST_SPACE_CREATE(param),
        async onError(error) {
            if (error instanceof HTTPError) {
                throw error.data
            }
        },
    });

    const { mutateAsync : CreateInvitationProfile } = useMutation({
        mutationKey : [key, "invitation", "profile","create"],
        mutationFn : (param : PARAMS.API_POST_INVITATION_PROFILE) => API_POST_INVITATION_PROFILE(roomId as string, param),
                async onError(error) {
            if (error instanceof HTTPError) {
                throw error.data
            }
        },
    })

    return { CreateSpace, CreateInvitationProfile }
}
