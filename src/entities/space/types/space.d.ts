import type z from "zod";
import type {
    SpaceCreateSchema,
    SpaceInfoShema,
    SpaceMyProfileShema,
    SpaceStartingPointSchema,
    SpaceUserShema,
    SpaceTasteCollectionShema,
} from "@/model/model.space";

declare global {
    namespace PARAMS {
        interface API_POST_INVITATION_PROFILE {
            nickname: string;
            pin: string;
            photoUrl: string | null;
        }

        interface API_POST_INVITATION_PROFILE {
            nickname: string;
            pin: string;
            photoUrl: string | null;
        }

        interface API_POST_SPACE_CREATE {
            /** 약속이름 */
            spaceName: string;

            /** 약속 시간 : new Date().toISOString() */
            scheduledAt: string;

            /** 약속 총원 */
            expectedMembers: number;

            /** 모임장 정보 */
            host: {
                /** 모임장 닉네임 */
                nickname: string;

                /** 모임 입장 비밀번호 */
                pin: string;

                /** 모임장 프로필 이미지 */
                photoUrl: string | null;
            };
        }

        interface API_POST_SPACE_LOGIN {
            profileId: string;
            pin: string;
        }
    }

    namespace API_SUCCESS {
        interface API_GET_SPACE_PROFILES {
            /** 모임 공간 ID (UUID) */
            spaceId: string;

            /** 모임 공간 참여자 프로필 목록 (joinedAt 오름차순 정렬) */
            profiles: ITEM.SPACE_PROFILE[];
        }

        interface API_GET_SPACE {
            /** 모임 식별 아이디 */
            spaceId: string;

            /** 모임 명 */
            spaceName: string;

            /** 모임장 닉네임 */
            hostNickname: string;

            /** 약속 정보 */
            meeting: ITEM.METTING;
        }

        type API_POST_SPACE_CREATE = ITEM.SPACE_INFO;

        type API_POST_SPACE_LOGIN = ITEM.SPACE_INFO;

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

        type API_GET_SPACE_CANDIDATES = {
            spaceId : string;
            meetingId : string;
            meetingStatus : SPACE_STATUS;
            votingStartedAt : string | null;

            /** 투표 시작 시 고정된 1인당 선택 한도. 시작 전 또는 스냅샷이 없는 기존 회차는 null */
            votingSelectionLimit: 1 | 2 | 3 | null;

            candidates: ITEM.CANDIDATES[];

            /** 투표 시작 시 추천 결과. 미사용 또는 시작 전에는 null */
            recommendationStatus: "READY" | "PARTIAL" | "UNAVAILABLE" | null;
        };
    }

    namespace ITEM {
        interface SPACE_PROFILE {
            /** 프로필 ID (UUID) — POST /api/spaces/:roomId/session의 profileId로 전달 */
            id: string;

            /** 참여자 닉네임 */
            nickname: string;

            /** 프로필 이미지 URL (미설정 시 null) */
            photoUrl: string | null;

            /** 모임장(방장) 여부 */
            isHost: boolean;

            /** 모임 공간 최초 참여 시각 (ISO 8601 UTC) */
            joinedAt: string;
        }

        interface INVITATION_PROFILE {
            /** 모임 공간 ID (UUID) */
            spaceId: string;

            /** 모임 공간 이름 */
            spaceName: string;

            /** 모임 공간의 최신 모임 회차 요약 정보 */
            meeting: ITEM.METTING & {
                /** 모임장이 초대 링크를 처음 공유한 시각 (ISO 8601 UTC, 공유 전이면 null) */
                sharedAt: string;
            };
            /** 현재 세션이 발급된 참여자 프로필 정보 */
            profile: SESSION_PROFILE;
        }

        interface SPACE_INFO {
            /** 모임 고유 ID */
            spaceId: string;

            /** 모임 이름 */
            spaceName: string;

            /** 약속 정보 */
            meeting: ITEM.METTING;
            profile: SESSION_PROFILE;
        }

        interface TASTE_INPUT_MEMBER {
            /** 프로필 ID (UUID) */
            profileId: string;

            /** 닉네임 */
            nickname: string;

            /** 프로필 사진 경로 (없으면 null) */
            photoUrl: string;

            /** 모임장 여부 */
            isHost: boolean;

            /** 요청한 세션 본인 여부 */
            isMe: boolean;

            /** 출발 위치 이름. 화면에서는 "OO역 출발"로 표시 */
            startingPointName: string;

            /** 출발지·취향·장소 제안 3단계 완료 시각 중 가장 늦은 시각 (ISO 8601 UTC) */
            completedAt: string;
        }

        /** AI 추천 유형. 중간 지점(MIDPOINT), 공통 취향(COMMON_TASTE), 주변 장소(NEARBY). 직접 제안 또는 추천 유형 정보가 없으면 null입니다. */
        type CANDIDATES_AI_CATEGORY = "MIDPOINT" | "COMMON_TASTE" | "NEARBY";

        interface CANDIDATES {
            id: string;

            /** 직접 제안(USER) 또는 AI 추천(AI) */
            sourceType: "USER" | "AI";

            /** AI 추천 유형. 중간 지점(MIDPOINT), 공통 취향(COMMON_TASTE), 주변 장소(NEARBY). 직접 제안 또는 추천 유형 정보가 없으면 null입니다. */
            aiCategory: CANDIDATES_AI_CATEGORY | null;

            /** AI 추천 카드에 표시할 이유. 직접 제안 또는 이유 정보가 없으면 null입니다. */
            aiReason: string | null;

            /** AI 중간 지점 계산 기준. 직선거리(DISTANCE) 또는 대중교통 시간(TRANSIT_TIME)이며, 직접 제안 또는 기준 정보가 없으면 null입니다. */
            aiBasis: "DISTANCE" | "TRANSIT_TIME" | null;

            name: string;

            /** 장소 업종 또는 분류. 정보가 없으면 null입니다. */
            category: string | null;

            /** 후보 장소의 전체 주소 */
            address: string;

            /** 
             * 지하철 노선 표시 문자열. 정보가 없으면 null입니다. 
             * 2026.12.11 07:21 박수현 : 지하철 노선 무조건 인근 지하철로 보내 줄 수 없는지 확인 필요
             * */
            subwayLine: string | null;


            latitude: number;

            longitude: number;

            /** 외부 장소 데이터 식별자. 정보가 없으면 null입니다. 후보 식별에는 id를 사용합니다. */
            externalPlaceId: string | null;

            /** 제안자 수 */
            proposerCount : number;
            
            /** 제안자 닉네임 */
            proposerNicknames : string[];
        }
    }

    /**
     * 모임 진행 상태
     * COLLECTING: 모임 정보·취향/출발지/장소 제안 수집 중
     * VOTING: 투표 진행 중
     * VOTE_CLOSED: 투표 마감(확정 대기)
     * CONFIRMED: 최종 모임 장소 확정 완료, ENDED: 모임 일정 종료
     */
    type SPACE_STATUS =
        | "COLLECTING"
        | "VOTING"
        | "VOTE_CLOSED"
        | "CONFIRMED"
        | "ENDED";
}

export {};
