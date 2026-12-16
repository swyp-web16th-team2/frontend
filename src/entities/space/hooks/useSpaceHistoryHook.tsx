import { useParams } from "react-router-dom";

import { useQuery } from "@tanstack/react-query"
import { API_GET_SPACE_HISTORY } from "../api/api.get.space.history";

export const useSpaceHistoryHook = () => {

    const { roomId, meetingId } = useParams();

    const { isLoading, data, refetch } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY,roomId, meetingId, "history"],
        queryFn : () => API_GET_SPACE_HISTORY(roomId as string)
    })

    return {
        history : data,
        RefetchHistory : refetch,
        isLoading,
    }
}