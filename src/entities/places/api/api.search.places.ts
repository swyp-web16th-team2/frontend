import { CLIENT_API } from "@/shared/api/instance";

export async function API_GET_SEARCH_PLACE(q : string, page : number, size = 15) {
    try {
        const api = await CLIENT_API("places/search",{
            method : "get",
            searchParams : { q, page, size }
        });

        if(!api.ok) return 

        const result = await api.json<API_SUCCESS.API_GET_SEARCH_PLACE>();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}