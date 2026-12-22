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
        interface API_PATCH_SPACE {
            spaceName: string;
            meetingName: string;
            scheduledAt: string;
        }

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

        interface API_POST_CREATE_SPACE_MEETING {
            meetingName: FORM.SPACE_INFO_ITEM["spaceName"];
            scheduledAt: FORM.SPACE_INFO_ITEM["spacePromiseSchedule"];
            expectedMembers: FORM.SPACE_INFO_ITEM["spaceExpectMembers"];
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

        interface API_GET_SPACE_CANDIDATES {
            spaceId: string;
            meetingId: string;
            meetingStatus: SPACE_STATUS;
            votingStartedAt: string | null;

            /** 마감 후 집계 결과 */
            result: {
                candidates: { candidateId: string; voteCount: number }[];
                winningCandidateIds: string[];
            };

            /** 투표 시작 시각 + 48시간 */
            votingEndsAt: string | null;

            /**  */
            votingEndedAt: string | null;

            /** 요청자가 마지막으로 선택한 후보 ID */
            myCandidateIds: string[];

            /** 현재 공간 모임원 전원이 제출했는지 여부 */
            allMembersVoted: boolean;

            /** 요청자가 모임장이며 현재 수동 마감할 수 있는지 여부 */
            canCloseVoting: boolean;

            /** 투표를 제출한 모임원 수(모임장 제외인듯) */
            submittedBallotCount: number;

            /** 투표 시작 시 고정된 1인당 선택 한도. 시작 전 또는 스냅샷이 없는 기존 회차는 null */
            votingSelectionLimit: 1 | 2 | 3 | null;

            candidates: ITEM.CANDIDATES[];

            /** 투표 시작 시 추천 결과. 미사용 또는 시작 전에는 null */
            recommendationStatus: "READY" | "PARTIAL" | "UNAVAILABLE" | null;
        }

        type API_GET_SPACE_HOME = ITEM.HOME;

        interface API_PATCH_SPACE {
            spaceId: string;
            spaceName: string;
            meeting: ITEM.METTING;
        }

        interface API_GET_SPACE_MAP {
            spaceId: string;

            /** 현재 모임 회차 ID */
            meetingId: string;

            /** 모임 진행 상태 COLLECTING: 모임 정보·취향/출발지/장소 제안 수집 중 VOTING: 투표 진행 중 VOTE_CLOSED: 투표 마감(확정 대기) CONFIRMED: 최종 모임 장소 확정 완료, ENDED: 모임 일정 종료 */
            status: SPACE_STATUS;

            /** 현재 세션이 모임장인지 (약속 없음 화면 분기용) */
            isHost: boolean;

            /** 장소가 확정(CONFIRMED)되어 지도 정보를 보여줄 수 있으면 true. 확정 전·종료 후(공백기)에는 false이고 나머지 값은 null */
            available: boolean;

            /** 확정 장소가 서울 안이라 혼잡도·도로통제를 제공하면 true. 서울 밖이면 false("서울 지역만 제공" 안내) */
            supported: boolean;

            /** 확정 장소 (available이 false면 null) */
            center: {
                name: string;
                address: string;
                latitude: number;
                longitude: number;
            } | null;

            /** 확정 장소에서 가장 가까운 서울시 혼잡도 장소(2km 이내)의 혼잡도. 근처 장소가 없거나 마지막 수집 후 1시간이 지나면 null("혼잡도 정보 없음") */
            congestion: {
                /** 서울시 혼잡도 장소 코드 */
                areaCode: string;

                /** 혼잡도 기준 장소 이름 */
                areaName: string;

                /** 확정 장소에서 혼잡도 기준 장소까지 직선거리(m, 최대 2,000) */
                distanceM: integer;

                /** 혼잡도 4단계 (RELAXED: 여유, NORMAL: 보통, SLIGHTLY_CROWDED: 약간 붐빔, CROWDED: 붐빔) */
                level: "RELAXED" | "NORMAL" | "SLIGHTLY_CROWDED" | "CROWDED";

                /** 서울시 혼잡도 안내 문구 */
                message: string | null;

                /** 서울시가 측정한 시각 (5분 단위로 갱신) */
                measuredAt: string;

                /** 서울시 API 장애로 마지막 수집 데이터를 제공하는지 여부 */
                isStale: boolean;

                populationMin: number | null;

                populationMax: number | null;
            } | null;

            /** 확정 장소 반경 1km 도로통제. 마지막 수집 후 1시간이 지나면 null("도로통제 정보 없음")이고, 통제가 없으면 hasControl=false */
            roadControl: {
                /** 통제 조회 반경(m */
                radiusM: number;

                /** 반경 안에 진행 중인 통제가 있는지 (있음/없음) */
                hasControl: boolean;

                count: number;

                /** 도로통제를 마지막으로 수집한 시각 (10분 주기) */
                checkedAt: string;

                /** 서울시 API 장애로 마지막 수집 데이터를 제공하는지 여부 */
                isStale: boolean;

                /** 가까운 순으로 정렬한 진행 중인 통제 */
                items: ITEM.ROAD_CONTROL_ITEM[];
            } | null;
        }

        interface API_POST_CREATE_SPACE_MEETING {
            spaceId : string,
            spaceName : string,
            meeting : ITEM.METTING
        }

        interface API_GET_SPACE_HISTORY {
            spaceId : string

            items : {

                /** 종료된 모임 회차 ID (UUID) */
                meetingId : string

                /** 종료된 모임 이름 */
                name : string

                /** 모임 약속 일시 (ISO 8601 UTC) */
                scheduledAt : string

                /** 모임 종료 시각 (ISO 8601 UTC, 미기록 시 null) */
                endedAt : string | null

                /** 모임장이 설정했던 목표 예상 인원 */
                expectedMembers : number

                /** 해당 모임에 입력 레코드를 제출한 참여자 수 (실제 오프라인 참석 인원과 다를 수 있음) */
                participantCount : number

                /** 최종 확정 장소 정보 */
             confirmedPlace : {
               /** 최종 확정된 모임 장소명 */ 
                name : string

                /** 최종 확정된 모임 장소 주소 */
                address : string

                /** 확정 장소 위도 */ 
                latitude : number

                /** 확정 장소 경도 */
                longitude : number
                }
            }[]
        }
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

            /** 카드에 표시할 주소(구, 동네명) */
            displayAddress: string;

            /**
             * 지하철 노선 표시 문자열. 정보가 없으면 null입니다.
             * 2026.12.11 07:21 박수현 : 지하철 노선 무조건 인근 지하철로 보내 줄 수 없는지 확인 필요
             * */
            subwayLine: string | null;

            subwayLines: string[];

            latitude: number;

            longitude: number;

            /** 외부 장소 데이터 식별자. 정보가 없으면 null입니다. 후보 식별에는 id를 사용합니다. */
            externalPlaceId: string | null;

            /** 제안자 수 */
            proposerCount: number;

            /** 제안자 닉네임 */
            proposerNicknames: string[];

            /** 투표 진행 중 이 후보를 선택한 모임원 수. 투표 진행 상태가 아니면 null이며, 마감 집계는 result에서 확인합니다.' */
            voteCount: number | null;

            /** 투표 진행 중 1표 이상을 받은 현재 최다 득표 후보이면 true. 공동 선두는 모두 true이며 득표가 없거나 투표 진행 상태가 아니면 false입니다. */
            isLeading: boolean;
        }

        interface HOME_CONFIRMED_PLACE {
            /** 확정 장소 명 */
            name: string;

            /** 확정 장소 주소 */
            address: string;

            /** */
            latitude: number;

            /** */
            longitude: number;
        }

        interface HOME {
            spaceId: string;

            /** 모임 이름 */
            spaceName: string;

            /** 약속에 참여한 프로필 수 */
            memberCount: number;

            /** 현재 약속(가장 최근에 만든 약속) ID */
            meetingId: string;

            /** 약속 이름 */
            meetingName: string;

            /** 모임 진행 상태 COLLECTING: 모임 정보·취향/출발지/장소 제안 수집 중 VOTING: 투표 진행 중 VOTE_CLOSED: 투표 마감(확정 대기) CONFIRMED: 최종 모임 장소 확정 완료, ENDED: 모임 일정 종료 */
            status: SPACE_STATUS;

            /** 약속 날짜 */
            scheduledAt: string;

            /** KST 날짜 기준 모임까지 남은 일수. 0이면 당일(D-Day), 양수면 D-n, 음수면 모임 날짜가 지남 */
            dDay: number;

            /** 현재 세션이 모임장인지 여부 */
            isHost: boolean;

            /** 확정 장소. CONFIRMED·ENDED 상태일 때만 값이 있고 확정 전에는 null */
            confirmedPlace: HOME_CONFIRMED_PLACE | null;

            /** 모임 종료 버튼 노출 여부. 모임장 + CONFIRMED + 모임 날짜(KST)가 지났을 때(다음 날 0시부터)만 true */
            canEnd: boolean;

            /** 모임 종료 시각. ENDED가 아니면 null */
            endedAt: string | null;
        }

        interface ROAD_CONTROL_ITEM {
            /** TOPIS 돌발 ID */
            id: string;

            /** 통제 구간의 도로명 (서울시 링크 정보 기준). link_id가 없거나 아직 찾지 못했으면 null */
            roadName : string | null

            /** 통제 구간 시작 지점 이름. 없으면 null */
            startNodeName : string | null

            /** 통제 구간 끝 지점 이름. 없으면 null (예: ${startNodeName} > ${endNodeName}로 구간 표시) */
            endNodeName : string | null

            /** 안내문 첫 줄(제목). 사고·고장처럼 한 줄만 오는 경우 그 문장 전체 */
            title : string | null;

            /** 안내문의 "장소 :" 줄. 형식이 없는 건(짧은 사고·고장 등)은 null. 도로명은 roadName을 쓰세요 */
            place : string | null;

            /** 안내문의 "통제 :" 줄. 없으면 null */
            control : string | null

            /** 통제 유형 (ACCIDENT: 사고·고장, CONSTRUCTION: 공사, RALLY_EVENT: 집회·행사, ETC: 기타) */
            type: "ACCIDENT" | "CONSTRUCTION" | "RALLY_EVENT" | "ETC";

            /** TOPIS 통제 내용 문장 */
            description: string;

            latitude: number;

            longitude: number;

            /** 확정 장소에서 통제 지점까지 직선거리(m) */
            distanceM: number;

            /** 발생 시각 */
            startedAt: string;

            /** 해제 예정 시각 (TOPIS에 없으면 null) */
            expectedClearAt: string | null;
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
