import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_SPACE_HOME(roomId : string) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/home`, {
            method : "get"
        }).json<API_SUCCESS.API_GET_SPACE_HOME>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}