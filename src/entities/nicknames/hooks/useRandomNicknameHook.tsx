import { useQuery } from "@tanstack/react-query"
import { API_GET_RANDOM_NICKNAME } from "../api/api.random.nickname"

export const useRandomNicknameHook = () => {

    const { data } = useQuery({
        queryKey : [import.meta.env.VITE_RANDOM_NICKNAME_QUERY_KEY],
        queryFn : API_GET_RANDOM_NICKNAME
    })    

    return { nickname : data }
}