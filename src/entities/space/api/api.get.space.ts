import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_SPACE(roomId : string) {
    try {
        const api = await CLIENT_API.get(`spaces/${roomId}`);

        if(!api.ok) return null

        const result = await api.json() as SPACE_ITEM;

        return result
    }
    catch(err) { 
        console.log("API_GET_SPACE error",err);
        throw err;
    }
}