declare global {
    namespace ITEM {
        interface IS_KAKAO_SHARED_ITEM {
            /** 모임 공간 ID (UUID) */
            spaceId : string

            /** 최신 모임 회차 ID (UUID) */
            meetingId : string

            /** 모임장 최초 초대 링크 공유 시각 (ISO 8601 UTC). 모임장이 아직 공유하지 않았거나 모임원이 먼저 호출한 경우 null */
            sharedAt : string | null

            /** sharedAt + 48시간으로 계산된 자동 투표 전환 예정 시각 (서버 계산 값, ISO 8601 UTC, sharedAt이 null이면 null) */
            votingAutoStartAt : string | null
        }
    }

    namespace API_SUCCESS {
        type API_POST_IS_KAKAO_SHARED = ITEM.IS_KAKAO_SHARED_ITEM

        type API_GET_IS_KAKAO_SHARED = ITEM.IS_KAKAO_SHARED_ITEM
    }
}

export {}