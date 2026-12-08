import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

import { API_GET_PROFILE } from "../api/api.me"


export const useMeHook = () => {

    const { roomId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId],
        queryFn : API_GET_PROFILE
    })    

    return {
        me : data,
        isLoading
    }
}