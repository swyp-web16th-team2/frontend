import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { API_GET_SPACE_HOME } from "../api/api.get.space.home";

export const useSpaceHomeHook = (watchPending = false) => {

    const { roomId, meetingId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY,roomId, meetingId, "home"],
        queryFn : () => API_GET_SPACE_HOME(roomId as string),
        refetchInterval: query => watchPending && query.state.data?.status === "VOTE_CLOSED" ? 10000 : false
    })

    return {
        roomInfo : data,
        isLoading
    }
}