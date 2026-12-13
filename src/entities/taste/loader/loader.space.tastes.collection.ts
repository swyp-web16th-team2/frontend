import { queryclient } from "../../../app/provider/QueryProvider";
import { API_GET_SPACE_TASTE_COLLECTION } from "@/entities/taste/api/api.get.space.taste.collection";

export async function LoaderSpaceTastesCollection(roomId : string) {
    try {
        return await queryclient.query({
            queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, "taste"],
            staleTime : 0,
            queryFn : () => API_GET_SPACE_TASTE_COLLECTION(roomId)
        })
    }
    catch(err) { 
        console.log("loader.tastes.collection.ts error", err);
        throw err;
    }
}
