import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_SPACE_MEETING_CLOSE(roomId: string, meetingId: string ) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/meetings/${meetingId}/end`, {
            method: "post",
        }).json<{
            meetingId: string;
            status: SPACE_STATUS;
            endedAt: string;
        }>();

        return result
    } 
    catch (err) {
        console.log(err);
        throw err;
    }
}
