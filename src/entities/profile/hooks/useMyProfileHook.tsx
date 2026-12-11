import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

import { API_GET_MY_PROFILE } from "../api/api.get.my.profile"


export const useMyProfileHook = () => {

    const { roomId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId],
        queryFn : API_GET_MY_PROFILE
    })    

    return {
        me : data,
        isLoading
    }
}