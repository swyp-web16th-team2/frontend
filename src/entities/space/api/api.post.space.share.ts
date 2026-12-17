import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_SPACE_SHARE(roomId : string) {
    try {
        await CLIENT_API(`spaces/${roomId}/share`, {
            method : "post"
        })
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}