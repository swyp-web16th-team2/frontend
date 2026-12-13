import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_CREATE_SPACE_MEETING(roomId: String, params: PARAMS.API_POST_CREATE_SPACE_MEETING) {
    try {
        const result = CLIENT_API(`spaces/${roomId}/meetings`, {
            method: "post",
            json: params,
        }).json<API_SUCCESS.API_POST_CREATE_SPACE_MEETING>();

        return result
    } 
    catch (err) {
        console.log(err);
        throw err;
    }
}
