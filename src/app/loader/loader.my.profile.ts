import { redirect } from "react-router-dom";
import { queryclient } from "../provider/QueryProvider";

import { API_GET_PROFILE } from "@/entities/auth/api/api.me";

export async function LoaderMyProfile(roomId : string) {
    try {

        const data = await queryclient.query({
            queryKey : [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId],
            queryFn : () => API_GET_PROFILE()
        })

        if(roomId !== data?.profile.spaceId) return redirect("/error/room")

        return data
    }
    catch(err) {

        console.log("loader.space.info.ts error", err);
        // return redirect("/error/profile")
    }
}