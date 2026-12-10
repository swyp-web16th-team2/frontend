import { CLIENT_API } from "@/shared/api/instance";

export async function API_PUT_VOTING_BALLOT(roomId : string, meetingId : string, candidateIds : string[]) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/meetings/${meetingId}/voting/ballot`, {
            method : "put",
            json : { candidateIds }
        })
        .json<API_SUCCESS.API_PUT_VOTING_BALLOT>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}