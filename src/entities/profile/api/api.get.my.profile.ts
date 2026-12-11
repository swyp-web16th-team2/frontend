import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_MY_PROFILE() {
    try {

        const api = await CLIENT_API(`me`, {
            method : "get"
        });

        if(!api.ok) return null

        const result = await api.json<API_SUCCESS.API_GET_PROFILE>();

        return result
    }
    catch(err) { 
        console.log("API_GET_PROFILE error",err);
        throw err;
    }
}