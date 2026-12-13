import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { API_GET_SPACE_HOME } from "../api/api.get.space.home";

export const useSpaceHomeHook = () => {

    const { roomId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY,"home",roomId],
        queryFn : () => API_GET_SPACE_HOME(roomId as string)
    })

    return {
        roomInfo : data,
        isLoading
    }
}