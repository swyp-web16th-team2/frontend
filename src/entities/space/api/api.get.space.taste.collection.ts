import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_SPACE_TASTE_COLLECTION(roomId : string) {
    try {
        
        const result = await CLIENT_API(`spaces/${roomId}/inputs`, {
            method : "get"
        }).json<API_SUCCESS.API_GET_SPACE_TASTE_COLLECTION>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}