// import { redirect } from "react-router-dom";

import { API_GET_SPACE_PROFILES } from "@/entities/profile/api/api.get.space.profiles";
import { queryclient } from "@/app/provider/QueryProvider";

export async function LoaderSpaceProfiles(roomId : string, isRefetch? : boolean) {
    try {

        if(isRefetch) {
           return queryclient.refetchQueries({queryKey : [import.meta.env.VITE_SPACE_PROFILES_QUERY_KEY, roomId]})
        }
        else {
            await queryclient.query({
                queryKey : [import.meta.env.VITE_SPACE_PROFILES_QUERY_KEY, roomId],
                queryFn : () => API_GET_SPACE_PROFILES(roomId)
            });
        }
    }
    catch(err) {
        console.log("loader.space.profiles.ts error", err);
    }
}