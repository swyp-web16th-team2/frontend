import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_VOTING_CLOSE(roomId : string, meetingId : string) {
    try {
        const result = await CLIENT_API(`/spaces/${roomId}/meetings/${meetingId}/voting/close`, {
            method : "post"
        }).json<API_SUCCESS.API_POST_VOTING_CLOSE>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}