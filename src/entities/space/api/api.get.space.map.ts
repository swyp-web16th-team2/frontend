import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_SPACE_MAP(roomId : string) {
    try {
        const result = await CLIENT_API(`/spaces/${roomId}/map`, {
            method : "get"
        }).json<API_SUCCESS.API_GET_SPACE_MAP>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}