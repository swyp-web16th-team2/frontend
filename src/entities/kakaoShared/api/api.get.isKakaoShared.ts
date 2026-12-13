import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_IS_KAKAO_SHARED(roomId : string) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/share`, {
            method : "get"
        }).json<API_SUCCESS.API_GET_IS_KAKAO_SHARED>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}