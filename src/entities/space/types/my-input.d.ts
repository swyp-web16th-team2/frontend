declare global {

    namespace PARAMS {
        interface PUT_TASTES {
            startingPoint : {
                name : SPACE_STARTING_POINT_ITEM["startingPoint"]["name"],
                address : SPACE_STARTING_POINT_ITEM["startingPoint"]["address"],
                latitude : SPACE_STARTING_POINT_ITEM["startingPoint"]["latitude"],
                longitude : SPACE_STARTING_POINT_ITEM["startingPoint"]["longitude"]
            },
            tastes : SPACE_TASTE_COLLECTION["tasteCollections"],
            proposedPlace : SPACE_TASTE_COLLECTION["recommendPlace"] | null
        }        
    }

    namespace ITEM {
        interface SET_TASTES_RESPONSE {

            /** 모임 공간 ID (UUID) */
            spaceId : string;

            /** 최신 모임 회차 ID (UUID) */
            meetingId : string;

            /** 모임 진행 상태 (COLLECTING: 모임 정보·취향/출발지/장소 제안 수집 중, VOTING: 투표 진행 중, VOTE_CLOSED: 투표 마감(확정 대기), CONFIRMED: 최종 모임 장소 확정 완료, ENDED: 모임 일정 종료) */
            meetingStatus : SPACE_STATUS;

            /** 현재 사용자의 3가지 입력(출발 위치·취향·장소 제안/건너뛰기) 모두 완료 여부 */
            completed: boolean;

            /** 저장된 출발 위치 (아직 미입력 시 null) */
            startingPoint: {

                /** 출발 위치 이름/지점명 */
                name : string;

                /** 출발 위치 주소 */
                address : string;

                /** 출발 위치 위도 */
                latitude : number;

                /** 출발 위치 경도 */
                longitude : number;

                /** 출발 위치 마지막 저장 시각 (ISO 8601 UTC) */
                completedAt : string;
            };

            /** 선택한 오늘의 취향 3개 목록 (최초 미입력 시 빈 배열 [] 반환, 저장 시 전달한 순서를 그대로 유지해 반환) */
            tastes: string[];

            /** 취향 마지막 저장 시각 (미입력 시 null) */
            tasteCompletedAt : string | null;

            /** 저장된 희망 장소 제안 (미입력 또는 건너뛰기 선택 시 null) */
            proposedPlace: {
                /** 생성 또는 연결된 후보 장소 ID (UUID) */
                candidateId : string;

                /** 제안 장소 이름 */
                name : string;

                /** 장소 카테고리 (미입력 시 null) */
                category : string;

                /** 제안 장소 주소 */
                address : string;

                /** 인근 지하철역/호선명 (미입력 시 null) */
                subwayLine : string;

                /** 제안 장소 위도 */
                latitude: number;

                /** 제안 장소 경도 */
                longitude: number;

                /** 외부 지도 장소 ID (미입력 시 null) */
                externalPlaceId : string;
            };

            /** 희망 장소 제안을 건너뛰기로 저장했는지 여부 (proposedPlace 없이 저장하면 true, 아직 한 번도 저장하지 않았으면 false) */
            placeProposalSkipped: boolean;

            /** 희망 장소 제안(또는 건너뛰기) 마지막 완료 시각 (미입력 시 null) */
            placeProposalCompletedAt : string | null;
            progress: {
                /** 모임장이 설정한 목표 예상 인원 (2~8명) */
                expectedMembers : number;

                /** 출발지·취향·장소 제안(건너뛰기 포함) 3가지를 모두 완료한 현재 인원 수 (expectedMembers를 초과할 수도 있음) */
                completedMembers : number;
            };
        }        
    }
}

export {};
