declare global {
    interface SET_TASTES_PARAMS {
        startingPoint : {
            name : SPACE_STARTING_POINT_ITEM["startingPoint"]["name"],
            address : SPACE_STARTING_POINT_ITEM["startingPoint"]["address"],
            latitude : SPACE_STARTING_POINT_ITEM["startingPoint"]["latitude"],
            longitude : SPACE_STARTING_POINT_ITEM["startingPoint"]["longitude"]
        },
        tastes : SPACE_TASTE_COLLECTION["tasteCollections"],
        proposedPlace : SPACE_TASTE_COLLECTION["recommendPlace"] | null
    }

    interface SET_TASTES_RESPONSE_ITEM {
        spaceId : string;
        meetingId : string;
        meetingStatus : string;
        completed: boolean;
        startingPoint: {
            name : string;
            address : string;
            latitude : number;
            longitude : number;
            completedAt : string;
        };
        tastes: string[];
        tasteCompletedAt : string;
        proposedPlace: {
            candidateId : string;
            name : string;
            category : string;
            address : string;
            subwayLine : string;
            latitude: number;
            longitude: number;
            externalPlaceId : string;
        };
        placeProposalSkipped: false;
        placeProposalCompletedAt : string;
        progress: {
            expectedMembers : number;
            completedMembers : number;
        };
    }
}

export {};
