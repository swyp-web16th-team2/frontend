declare global {
    namespace ITEM {
        interface VOTING_CLOSE_RESULT_ITEM {
            candidates: {
                candidateId: string;
                voteCount: number;
            }[];

            winningCandidateIds: string[];
        }
    }

    namespace API_SUCCESS {
        interface API_POST_VOTING_CLOSE {
            meetingId: string;
            meetingStatus: SPACE_STATUS;
            votingEndedAt: string;

            result: ITEM.VOTING_CLOSE_RESULT_ITEM;
        }

        interface API_POST_VOTING_CONFIRM {
            meetingId: string;
            meetingStatus: SPACE_STATUS;
            candidateId: string;
            confirmedAt: string;
        }
    }
}

export {};
