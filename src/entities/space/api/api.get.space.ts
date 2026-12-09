import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_SPACE(roomId : string) {
    try {
        const api = await CLIENT_API.get(`spaces/${roomId}`);

        if(!api.ok) throw api.statusText

        const result = await api.json<API_SUCCESS.API_GET_SPACE>();

        return result
    }
    catch(err) { 
        console.log("API_GET_SPACE error",err);
        throw err;
    }
}