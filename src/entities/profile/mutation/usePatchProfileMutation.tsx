import { useMutation } from "@tanstack/react-query"
import { API_PATCH_MY_PROFILE } from "../api/api.patch.my.profile"
import { useParams } from "react-router-dom"

export const usePatchProfileMutation = () => {

    const { roomId } = useParams();

    const { mutateAsync : EditMyProfile, isPending } = useMutation({
        // 오프라인 저장을 재연결 시점까지 보류하지 않고 화면에서 재시도할 수 있게 한다.
        networkMode: "always",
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