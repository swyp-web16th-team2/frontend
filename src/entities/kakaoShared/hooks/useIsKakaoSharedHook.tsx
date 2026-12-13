import { useParams } from "react-router-dom"

import { useQuery } from "@tanstack/react-query"

import { API_GET_IS_KAKAO_SHARED } from "../api/api.get.isKakaoShared";

export const useIsKakaoSharedHook = () => {

    const { roomId } = useParams();

    const { data } = useQuery({
        queryKey : [import.meta.env.VITE_KAKAO_SHARED_STATUS_QUERY_KEY, roomId],
        queryFn : () => API_GET_IS_KAKAO_SHARED(roomId as string)
    })

    return {
        isShared : data?.sharedAt
    }
}