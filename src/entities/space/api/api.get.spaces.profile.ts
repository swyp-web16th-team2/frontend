import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_SPACES_PROFILES(roomId : string) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/profiles`, {
            method : "get"
        })
        .json<API_SUCCESS.API_GET_SPACES_PROFILES>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}