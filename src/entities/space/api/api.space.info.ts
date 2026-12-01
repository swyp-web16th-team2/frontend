export async function API_GET_SPACE_INFO(roomId : string) {
    try {
        roomId
        return {
            spaceName : "모임명",
            spaceHost : "모임장",
            spaceSchedule : new Date().toISOString(),
            member : 2
        }
    }
    catch(err) { 
        console.log("API_GET_SPACE_INFO error",err);
        throw err;
    }
}