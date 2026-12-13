import { CLIENT_API } from "@/shared/api/instance";

export async function API_PATCH_MY_PROFILE(param : PARAMS.API_PATCH_MY_PROFILE) {
    try {
        const result = await CLIENT_API(`me`, {
            method : "patch",
            json : { ...param }
        }).json<API_SUCCESS.API_PATCH_MY_PROFILE>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}