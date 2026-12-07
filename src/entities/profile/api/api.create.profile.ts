import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_PROFILE_CREATE(param : SPACE_MY_PROFILE_ITEM & { myRoll : SPACE_ROLL }) {
    try {
        const api = await CLIENT_API.post("profile", {
            json : {
                nickname : param.myNickname, 
                password : param.myPassword,
                photoUrl : "",
                roll : param.myRoll,
                createdAt : new Date().toISOString()
            }
        })

        if(!api.ok) throw null

        const result = await api.json();

        return result
        
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}