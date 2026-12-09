import { CLIENT_API } from "@/shared/api/instance";

/** 모임 공간 및 초기 모임 생성 */
export async function API_POST_SPACE_CREATE(param : PARAMS.API_POST_SPACE_CREATE) {
    try {

        const api = await CLIENT_API.post("spaces", {
            json : param
        })

        const result = await api.json<API_SUCCESS.API_POST_SPACE_CREATE>();

        return result
    }
    catch(err) { 
        console.log(err, "FDSF");
        throw err;
    }
}