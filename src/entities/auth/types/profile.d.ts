declare global {
    /** 모임에서의 역할 */
    type SPACE_ROLL = "HOST" | "MEMBER";

    interface PROFILE_ITEM {
        profile: {
            id: string;
            spaceId: string;
            nickname: string;
            photoUrl: string | null;
            isHost: true;
            joinedAt: string;
        };
        space: {
            id: string;
            name: string;
        };
        meeting: {
            id: string;
            name: string;
            scheduledAt: string;
            expectedMembers: number;
            currentMembers: number;
            status: SPACE_STATUS;
            myInput: {
                startingPointCompleted: boolean;
                tasteCompleted: boolean;
                placeProposalCompleted: boolean;
            };
        };
    }

    interface PROFILE_ITEM_PARAM extends SPACE_MY_PROFILE_ITEM {
        myRoll: SPACE_ROLL;
    }
}

export {};
