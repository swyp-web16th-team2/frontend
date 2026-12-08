import { useMutation } from "@tanstack/react-query"
import { API_POST_PROFILE_IMG } from "../api/api.profile.img";

export const useFileUploadMutation = () => {
    
    const key = import.meta.env.VITE_SPACE_QUERY_KEY;

    const { mutateAsync : UploadProfileImg } = useMutation({
        mutationKey : [key,"img"],
        mutationFn : (param : FormData) => API_POST_PROFILE_IMG(param),
        onSuccess() {},
        onError() {}
    })

    return { UploadProfileImg }
}