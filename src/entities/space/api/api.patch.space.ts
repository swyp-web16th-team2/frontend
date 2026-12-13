import { CLIENT_API } from "@/shared/api/instance";

export async function API_PATCH_SPACE(roomId : string, data : PARAMS.API_PATCH_SPACE) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}`, {
            method : "patch",
            json : data
        }).json<API_SUCCESS.API_PATCH_SPACE>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}