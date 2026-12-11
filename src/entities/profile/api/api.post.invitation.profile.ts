import { CLIENT_API } from "@/shared/api/instance";

/** 초대 링크 신규 모임원 참가 */
export async function API_POST_INVITATION_PROFILE(roomId : string, param : PARAMS.API_POST_INVITATION_PROFILE) {
    try {
        const result = await CLIENT_API(`spaces/${roomId}/profiles`, {
            method : "post",
            json : param
        }).json<ITEM.INVITATION_PROFILE>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}