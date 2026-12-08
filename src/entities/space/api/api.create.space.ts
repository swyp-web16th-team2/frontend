import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_SPACE_CREATE(param : API_POST_SPACE_CREATE_PARAMS) {
    try {

        const api = await CLIENT_API.post("spaces", {
            json : param
        })

        const result = await api.json<SUCCESS_API_POST_SPACE_CREATE>();

        return result
    }
    catch(err) { 
        console.log(err, "FDSF");
        throw err;
    }
}