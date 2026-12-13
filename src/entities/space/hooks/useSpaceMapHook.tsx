import { useQuery } from "@tanstack/react-query"
import { API_GET_SPACE_MAP } from "../api/api.get.space.map"
import { useParams } from "react-router-dom"

export const useSpaceMapHook = () => {

    const { roomId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY,"home",roomId, "map"],
        queryFn : () => API_GET_SPACE_MAP(roomId as string)
    })

    return {
        mapData : data,
        isLoading
    }
}