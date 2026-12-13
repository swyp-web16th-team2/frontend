import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_KAKAO_SHARED(roomId : string) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/share`, {
            method : "post"
        }).json<API_SUCCESS.API_POST_IS_KAKAO_SHARED>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}