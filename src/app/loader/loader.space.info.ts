import { queryclient } from "../provider/QueryProvider";

import { API_GET_SPACE_INFO } from "@/entities/space/api/api.space.info";

export async function LoaderSpaceInfo(roomId : string) {
    try {
        return await queryclient.query({
            queryKey : [import.meta.env.VITE_SPACE_INFO_QUERY_KEY, roomId],
            queryFn : () => API_GET_SPACE_INFO(roomId)
        })
    }
    catch(err) {
        console.log("loader.space.info.ts error", err);
        return null
    }
}