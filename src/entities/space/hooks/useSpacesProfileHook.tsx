import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { API_GET_SPACES_PROFILES } from "../api/api.get.spaces.profile";

export const useSpacesProfileHook = () => {

    const { roomId } = useParams();

    const { data, refetch } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_PROFILES_QUERY_KEY, roomId],
        queryFn : () => API_GET_SPACES_PROFILES(roomId as string)
    })

    return {
        profiles : data?.profiles??[],
        RefetchspaceProfiles : refetch
    }
}