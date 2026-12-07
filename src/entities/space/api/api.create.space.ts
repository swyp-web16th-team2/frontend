import { CLIENT_API } from "@/shared/api/instance";

export async function API_POST_SPACE_CREATE(param : SPACE_ITEM_PARAM) {
    try {
        const api = await CLIENT_API.post("spaces", {
            json : {
                name : param.spaceName,
                expectedMembers : param.spaceExpectMembers,
                schedule : param.spacePromiseSchedule,
                ownerProfileId : param.ownerId,
                createdAt : new Date().toISOString(),
                profiles : param.members                
            }
        })
        
        if(!api.ok) return 

        const result = await api.json();

        return result
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}