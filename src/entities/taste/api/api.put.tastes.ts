import { CLIENT_API } from "@/shared/api/instance";

export async function API_PUT_TASTES(roomId : string, params : PARAMS.PUT_TASTES) {
    try {
        const api = await CLIENT_API(`spaces/${roomId}/my-input`, {
            method : "put",
            json : params
        });

        const result = await api.json();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}