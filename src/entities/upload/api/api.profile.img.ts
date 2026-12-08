import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_PROFILE_IMG(param : FormData) {

    throw "API_POST_PROFILE_IMG error"
    try {
        const api = await CLIENT_API("uploads/profile-photo", {
            method : "post",
            body : param
        });

        if(!api.ok) return

        const result = await api.json() as API_POST_PROFILE_IMG

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}