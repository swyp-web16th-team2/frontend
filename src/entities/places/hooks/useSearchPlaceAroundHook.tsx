import { useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { API_GET_PLACES_NEARBY } from "../api/api.get.places.nearby"

import { distanceMeters } from "@/entities/space/lib/mapSearchArea"

export function nearbyWithinWalk(data: API_SUCCESS.API_GET_PLACES_NEARBY, origin?: { x: number; y: number }) {
    const items = data.items.flatMap(item => {
        if (!origin) return item.walkMinutes > 0 && item.walkMinutes <= 10 ? [item] : []

        // 지도 이동 후 API의 기준점은 지도 중심이다. 약속 장소 기준으로 API와 같은 보정식을 적용한다.
        const distanceM = distanceMeters(origin.x, origin.y, item.longitude, item.latitude)
        const walkMinutes = Math.max(1, Math.ceil(distanceM * 1.3 / 67))
        return walkMinutes <= 10 ? [{ ...item, distanceM, walkMinutes }] : []
    })
    return { ...data, items, totalCount: items.length }
}

export const useSearchPlaceAroundHook = (name : string,category : ITEM.PLACE_CATEGORY, x : number, y : number, origin?: { x: number; y: number }) => {

    const { data: raw, isLoading } = useQuery({
        queryKey : ["place-search", "around",name, category, x, y],
        queryFn : () => API_GET_PLACES_NEARBY(category, x, y),
        enabled : !!category && !!x && !!y
    })

    const data = useMemo(() => raw && nearbyWithinWalk(raw, origin), [raw, origin])

    return {
        data,
        isLoading
    }
}