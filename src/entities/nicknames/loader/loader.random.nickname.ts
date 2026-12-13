import { queryclient } from "@/app/provider/QueryProvider";

import { API_GET_RANDOM_NICKNAME } from "@/entities/nicknames/api/api.random.nickname";

export async function LoaderRandomNickname() {
    try {
        return await queryclient.query({
            queryKey : [import.meta.env.VITE_RANDOM_NICKNAME_QUERY_KEY],
            queryFn : API_GET_RANDOM_NICKNAME,
            staleTime : 0,
        })
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}