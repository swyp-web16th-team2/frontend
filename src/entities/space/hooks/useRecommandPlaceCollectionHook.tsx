import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

import { API_GET_RECOMMAND_PLACE_COLLECTION } from "../api/api.get.recommand.place"

export const useRecommandPlaceCollectionHook = () => {

    const { roomId } = useParams() as { roomId : string };

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_RECOMMAND_PLACE_COLLECTION, roomId],
        queryFn : () => API_GET_RECOMMAND_PLACE_COLLECTION(roomId)
    })    

    return { 
        recommandPlaceCollections : data??[],
        isLoading
    }
}