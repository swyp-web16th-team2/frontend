declare global {
    namespace ITEM {
        interface METTING {
            /** 모임 회차 ID */
            id: string;

            /** 모임 이름 */
            name: string;

            /** 모임 생성 일자 */
            createdAt: string;

            /** 모임 약속 일시 */
            scheduledAt: string;

            /** 모임장이 설정한 목표 예상 인원 (2~8명) */
            expectedMembers: number;

            /** 현재 모임 공간에 가입한 실제 참여자 수 (최대 8명) */
            currentMembers: number;

            /** 공간 최대 정원(8명) 도달 여부 */
            isFull: false;

            /** 모임 진행 상태 COLLECTING: 모임 정보·취향/출발지/장소 제안 수집 중 VOTING: 투표 진행 중 VOTE_CLOSED: 투표 마감(확정 대기) CONFIRMED: 최종 모임 장소 확정 완료, ENDED: 모임 일정 종료 */
            status: SPACE_STATUS;

            /** 모임 전체 투표 완료 여부 */
            isVotingCompleted: boolean;

            /** 현재 로그인한 사용자의 최신 모임 후보 투표 제출 완료 여부 (POST /session, GET /me 응답 포함) */
            myVoteCompleted?: boolean;

            /** 투표 자동 시작 예정 시각 + 48시간 */
            votingAutoStartAt: string | null;

            /** 투표 시작 시각 */
            votingStartedAt: string | null;

            /** 투표 마감 예정 시각 */
            votingEndsAt: string | null;

            /** 투표 실제 마감 시각 */
            votingEndedAt: string | null;

            /** 최종 장소 확정 시각 */
            confirmedAt: string | null;

            /** 재입장한 사용자의 최신 모임 입력 단계별 완료 상태 (3개 필드 모두 true이면 취향 수집 완료) */
            myInput: {
                /** 출발 위치 입력 완료 여부 */
                placeProposalCompleted: boolean;

                /** 오늘의 취향 3개 선택 완료 여부 */
                startingPointCompleted: boolean;

                /** 희망 장소 제안(또는 건너뛰기) 완료 여부 */
                tasteCompleted: boolean;
            };
        }
    }
}

export {};
