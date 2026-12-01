import { queryclient } from "../provider/QueryProvider";

import { API_GET_MY_PROFILE } from "@/entities/space/api/api.my.profile";

export async function LoaderMyProfile(roomId : string) {
    try {
        return await queryclient.query({
            queryKey : [import.meta.env.VITE_MY_PROFILE_QUERY_KEY, roomId],
            queryFn : () => API_GET_MY_PROFILE(roomId)
        })
    }
    catch(err) {
        console.log("loader.space.info.ts error", err);
        return null
    }
}