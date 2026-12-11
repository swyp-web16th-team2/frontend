declare global {
    namespace API_SUCCESS {
        interface API_GET_SPACE_TASTE_COLLECTION {
            /** 모임 공간 ID (UUID) */
            spaceId: string;

            /** 최신 모임 회차 ID (UUID) */
            meetingId: string;

            /** 모임 진행 상태 (COLLECTING: 모임 정보·취향/출발지/장소 제안 수집 중, VOTING: 투표 진행 중, VOTE_CLOSED: 투표 마감(확정 대기), CONFIRMED: 최종 모임 장소 확정 완료, ENDED: 모임 일정 종료) */
            meetingStatus: SPACE_STATUS;

            /** 모임장이 설정한 예상 인원 (M) */
            expectedMembers: number;

            /** 현재 참가한 모임원 수 */
            currentMembers: number;

            /** 3단계 입력을 모두 마친 멤버 수 (N, members.length와 동일) */
            completedMembers: number;

            /** completedMembers >= 2이면 투표 시작하기 버튼 활성화 */
            canStartVoting: boolean;

            /** 모임 생성 시각 (ISO 8601 UTC) */
            createdAt: string;

            /** 모임장 최초 초대 링크 공유 시각 (없으면 null) */
            sharedAt: string | null;

            /** sharedAt + 48시간 자동 투표 전환 예정 시각 (없으면 null) */
            votingAutoStartAt: string | null;

            members: ITEM.TASTE_INPUT_MEMBER[];
        }
    }
}

export {}