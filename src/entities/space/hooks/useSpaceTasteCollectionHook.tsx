import { useParams } from "react-router-dom";

import { useQuery } from "@tanstack/react-query"
import { API_GET_SPACE_TASTE_COLLECTION } from "../api/api.get.space.taste.collection";

export const useSpaceTasteCollectionHook = () => {

    const { roomId } = useParams();

    const { data, refetch } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, "taste"],
        queryFn : () => API_GET_SPACE_TASTE_COLLECTION(roomId as string)
    })

    return {
        tasteCollection : data,
        mambers : data?.members??[],
        RefetchTastesCollection : refetch
    }
}