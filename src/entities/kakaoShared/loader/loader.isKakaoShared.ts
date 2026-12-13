import { redirect } from "react-router-dom";
import { queryclient } from "@/app/provider/QueryProvider";
import { API_GET_IS_KAKAO_SHARED } from "../api/api.get.isKakaoShared";

export async function LoaderIsKakaoShared(roomId : string) {
    try {
        return await queryclient.query({
            queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId],
            queryFn : () => API_GET_IS_KAKAO_SHARED(roomId),
        });
    }
    catch(err) {
        console.log("loader.isKakaoShared.ts error", err);
        return redirect("/error/room")
    }
}
