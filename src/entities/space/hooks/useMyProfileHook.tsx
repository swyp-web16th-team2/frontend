import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

import { API_GET_MY_PROFILE } from "../api/api.my.profile"


export const useMyProfileHook = () => {

    const { userId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_MY_PROFILE_QUERY_KEY, userId],
        queryFn : () => API_GET_MY_PROFILE(userId as string)
    })    

    return {
        profile : data,
        isLoading
    }
}