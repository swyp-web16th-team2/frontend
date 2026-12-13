import { redirect } from "react-router-dom";
import { queryclient } from "@/app/provider/QueryProvider";

import { API_GET_MY_PROFILE } from "@/entities/profile/api/api.get.my.profile";

export async function LoaderMyProfile(roomId : string) {
    try {

        const data = await queryclient.query({
            queryKey : [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId],
            queryFn : API_GET_MY_PROFILE
        })

        if(roomId !== data?.profile.spaceId) return redirect("/error/room")

        return data
    }
    catch(err) {

        console.log("loader.space.info.ts error", err);
        // return redirect("/error/profile")
    }
}