import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

import { API_GET_SPACE } from "@/entities/space/(get)/api/api.get.space";

export const useSpaceInqueryHook = () => {

    const { roomId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY,roomId],
        queryFn : () => API_GET_SPACE(roomId as string)
    });

    return {
        spaceInquery : data,
        isLoading
    }
}