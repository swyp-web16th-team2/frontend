import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_PROFILE_IMG(param : FormData) {

    try {
        const api = await CLIENT_API("uploads/profile-photo", {
            method : "post",
            body : param
        });

        if(!api.ok) return

        const result = await api.json() as API_SUCCESS.API_POST_PROFILE_IMG

        return result?.photoUrl
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}