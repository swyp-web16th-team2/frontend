import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_VOTING_CANDIDATES(roomId : string) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/candidates`, {
            method : "get"
        })
        .json<API_SUCCESS.API_GET_SPACE_CANDIDATES>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}