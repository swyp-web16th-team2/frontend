import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_SPACE_LOGIN(roomId : string, param : PARAMS.API_POST_SPACE_LOGIN) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/session`, {
            method : "post",
            json : param
        })
        .json<API_SUCCESS.API_POST_SPACE_LOGIN>();

        return result
    }
    catch(err) { 
        
        throw err;
    }
}