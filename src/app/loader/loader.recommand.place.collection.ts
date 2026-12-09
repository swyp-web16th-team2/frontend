import { API_GET_RECOMMAND_PLACE_COLLECTION } from "@/entities/space/api/api.get.recommand.place";
import { queryclient } from "../provider/QueryProvider";

export async function LoaderRecommandPlaceCollection(roomId : string) {
    try {
        return await queryclient.query({
            queryKey : [import.meta.env.VITE_RECOMMAND_PLACE_COLLECTION, roomId],
            queryFn : () => API_GET_RECOMMAND_PLACE_COLLECTION(roomId)
        })
    }
    catch(err) { 
        console.log("loader.recommand.place.collection.ts error", err);
        throw err;
    }
}