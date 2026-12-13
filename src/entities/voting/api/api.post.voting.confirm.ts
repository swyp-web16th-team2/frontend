import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_VOTING_CONFIRM(roomId : string, meetingId : string, candidateId : string) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/meetings/${meetingId}/voting/confirm`, {
            method : "post",
            json : { candidateId }
        }).json<API_SUCCESS.API_POST_VOTING_CONFIRM>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}