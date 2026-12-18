import { CLIENT_API } from "@/shared/api/instance";

/** 오류 제보 접수 */
export async function API_POST_BUG_REPORT(param: PARAMS.API_POST_BUG_REPORT) {
    try {
        const api = await CLIENT_API.post("bug-reports", {
            json: param,
        });

        const result = await api.json<API_SUCCESS.API_POST_BUG_REPORT>();

        return result;
    } catch (err) {
        console.log(err);
        throw err;
    }
}
