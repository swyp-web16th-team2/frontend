import { redirect } from "react-router-dom";
import { queryclient } from "../provider/QueryProvider";

import { API_GET_SPACE } from "@/entities/space/(get)/api/api.get.space";

export async function LoaderSpaceInfo(roomId : string) {
    try {
        return await queryclient.query({
            queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId],
            queryFn : () => API_GET_SPACE(roomId)
        });
    }
    catch(err) {
        console.log("loader.space.info.ts error", err);
        return redirect("/error/room")
    }
}