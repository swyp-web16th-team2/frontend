import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

import { API_GET_PROFILE } from "../api/api.get.profile"


export const useProfileHook = () => {

    const { userId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_PROFILE_QUERY_KEY, userId],
        queryFn : () => API_GET_PROFILE(userId as string)
    })    

    return {
        profile : data,
        isLoading
    }
}