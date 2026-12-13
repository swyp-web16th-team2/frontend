import { useQuery } from "@tanstack/react-query"
import { API_GET_PLACES_NEARBY } from "../api/api.get.places.nearby"

export const useSearchPlaceAroundHook = (name : string,category : ITEM.PLACE_CATEGORY, x : number, y : number) => {

    const { data, isLoading } = useQuery({
        queryKey : ["place-search", "around",name, category, x, y],
        queryFn : () => API_GET_PLACES_NEARBY(category, x, y),
        enabled : !!category && !!x && !!y
    })

    return {
        data,
        isLoading
    }
}