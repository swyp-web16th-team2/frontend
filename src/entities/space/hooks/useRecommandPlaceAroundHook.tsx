import { useInfiniteQuery } from "@tanstack/react-query"
import { useMemo } from "react"
import { API_GET_RECOMMAND_PLACE_AROUND } from "../api/api.get.recommand.place.around"

export const useRecommandPlaceAroundHook = (place : string, type : string) => {

    const { data, isLoading } = useInfiniteQuery({
        queryKey : [import.meta.env.VITE_RECOMMAND_PLACE_AROUND, place, type],
        queryFn : async () => {
            const places = await API_GET_RECOMMAND_PLACE_AROUND(place) ?? [];
            return type === "all" ? places : places.filter((item) => item.type === type);
        },
        initialPageParam : 0,
        getNextPageParam : () => {
            return undefined
        }
    })

    const recommandPlaceAround = useMemo(() => data?.pages.flat() ?? [], [data]);

    return { recommandPlaceAround, isLoading };
}
