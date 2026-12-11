import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_VOTING_START(roomId : string, meetingId : string) {
    try {
        const result = CLIENT_API(`spaces/${roomId}/meetings/${meetingId}/voting/start`, {
            method : "post"
        })
        .json<API_SUCCESS.API_POST_VOTING_START>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}