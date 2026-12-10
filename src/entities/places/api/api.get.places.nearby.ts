import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_PLACES_NEARBY(category : ITEM.PLACE_CATEGORY, lng : number, lat : number) {
    try {
        const result = CLIENT_API(`places/nearby`, {
            method : "get",
            searchParams : { category, lng, lat }
        }).json<API_SUCCESS.API_GET_PLACES_NEARBY>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}