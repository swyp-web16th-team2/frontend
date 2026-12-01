import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

import { API_GET_SPACE_INFO } from "@/entities/space/api/api.space.info";

export const useSpaceInfoHook = () => {

    const { roomId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_INFO_QUERY_KEY,roomId],
        queryFn : () => API_GET_SPACE_INFO(roomId as string)
    });

    return {
        spaceInfo : data,
        isLoading
    }
}