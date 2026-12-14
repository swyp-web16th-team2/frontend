declare global {
    namespace ITEM {}

    namespace API_SUCCESS {
        interface API_POST_VOTING_START {
            /** 모임 고유 아이디 */
            spaceId : string;

            /** 약속 고유 아이디 */
            meetingId : string;

            /**  */
            meetingStatus : SPACE_STATUS;

            /** 최초 투표 시작 시각. 시각 기록이 없는 기존 회차는 null */
            votingStartedAt : string;
        }

        interface API_PUT_VOTING_BALLOT {
            meetingId : string,

            candidateIds : string[],
            
            submittedAt : string
        }
    }
}

export {};
