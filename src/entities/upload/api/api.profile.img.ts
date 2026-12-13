import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_PROFILE_IMG(param : FormData) {

    try {
        const result = await CLIENT_API("uploads/profile-photo", {
            method : "post",
            body : param
        }).json<API_SUCCESS.API_POST_PROFILE_IMG>();

        return result?.photoUrl??null
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}