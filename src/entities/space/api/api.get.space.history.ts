import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_SPACE_HISTORY(roomId : string) {
    try {
        const result = CLIENT_API(`spaces/${roomId}/history`, {
            method : "get"
        }).json<API_SUCCESS.API_GET_SPACE_HISTORY>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}