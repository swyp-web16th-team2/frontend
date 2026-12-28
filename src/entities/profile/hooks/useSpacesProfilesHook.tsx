import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { API_GET_SPACE_PROFILES } from "../api/api.get.space.profiles";

export const useSpacesProfilesHook = () => {

    const { roomId } = useParams();

    const { data, refetch } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_PROFILES_QUERY_KEY, roomId],
        refetchOnMount: "always",
        refetchOnWindowFocus: "always",
        queryFn : () => API_GET_SPACE_PROFILES(roomId as string)
    })

    return {
        profiles : data?.profiles??[],
        RefetchspaceProfiles : refetch
    }
}