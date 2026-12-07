import { redirect } from "react-router-dom";
import { queryclient } from "../provider/QueryProvider";

import { API_GET_PROFILE } from "@/entities/profile/api/api.get.profile";

export async function LoaderMyProfile(roomId : string) {
    try {
        return await queryclient.query({
            queryKey : [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId],
            queryFn : () => API_GET_PROFILE(roomId)
        })
    }
    catch(err) {

        console.log("loader.space.info.ts error", err);
        return redirect("/error/profile")
    }
}