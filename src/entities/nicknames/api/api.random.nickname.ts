import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_RANDOM_NICKNAME() {
    try {
        const result = await CLIENT_API("nicknames/random", {
            method : "get"
        }).json<API_SUCCESS.API_GET_RANDOM_NICKNAME>();

        return result.nickname
    }
    catch(err) { 
                console.log("API_GET_RANDOM_NICKNAME error",err);
        throw err;
    }
}