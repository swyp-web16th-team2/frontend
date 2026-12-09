import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

import { API_GET_SPACE } from "@/entities/space/api/api.get.space";

export const useSpaceInqueryHook = () => {

    const { roomId } = useParams();

    const { data, isLoading, refetch } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY,roomId],
        queryFn : () => API_GET_SPACE(roomId as string)
    });

    return {
        spaceInquery : data,
        RefetchSpaceImnquery : refetch,
        isLoading
    }
}