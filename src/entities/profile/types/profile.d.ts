declare global {
    /** 현재 세션이 발급된 참여자 프로필 정보 */
    interface SESSION_PROFILE {
        /** 발급된 세션에 연결된 참여자 프로필 ID (UUID) */
        id: string;

        /** 참여자 닉네임 */
        nickname: string;

        /** 프로필 이미지 URL (미설정 시 null) */
        photoUrl: string;

        /** 모임장(방장) 여부 (스페이스 생성 시 true, 초대 링크 신규 참가 시 false, 재입장 시 기존 역할 반환) */
        isHost: boolean;
    }

    namespace PARAMS {
        interface API_PATCH_MY_PROFILE {
            nickname: string;
            photoUrl: string | null;
        }
    }

    namespace API_SUCCESS {
        type API_GET_PROFILE = ITEM.PROFILE;

        type API_PATCH_MY_PROFILE = ITEM.PROFILE;
    }

    namespace ITEM {
        interface PROFILE {
            /** 현재 세션의 참여자 프로필 정보 */
            profile: SESSION_PROFILE & {
                /** 소속 모임 공간 ID (UUID) */
                spaceId: string;

                /** 모임 공간 최초 참여 시각 (ISO 8601 UTC) */
                joinedAt: string;
            };
            /** 현재 세션이 소속된 모임 공간 요약 정보 */
            space: {
                /** 모임 공간 ID (UUID) */
                id: string;

                /** 모임 공간 이름 */
                name: string;
            };
            /** 소속 공간의 최신 모임 진행 상태 (생성된 모임이 없으면 null) */
            meeting: ITEM.METTING & {
                /** 모임장이 초대 링크를 처음 공유한 시각 (ISO 8601 UTC, 공유 전이면 null) */
                sharedAt: string;

                /** 현재 로그인한 사용자의 최신 모임 입력 단계별 완료 상태 */
                myInput: {
                    /** 출발 위치 입력 완료 여부 */
                    startingPointCompleted: boolean;

                    /** 오늘의 취향 3개 선택 완료 여부 */
                    tasteCompleted: boolean;

                    /** 희망 장소 제안(또는 건너뛰기) 완료 여부 */
                    placeProposalCompleted: boolean;
                };
            };
        }
    }
}

export {};
