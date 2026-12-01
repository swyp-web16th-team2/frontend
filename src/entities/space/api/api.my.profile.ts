export async function API_GET_MY_PROFILE(userId : string) {
    try {
        userId
        return {
            nickname : "유저닉네임",
            id : "profile-1"
        }
    }
    catch(err) { 
        console.log("API_GET_MY_PROFILE error",err);
        throw err;
    }
}