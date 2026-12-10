declare global {
    namespace API_SUCCESS {
        type API_GET_SEARCH_PLACE = RESPONSE_LIST_MODEL<ITEM.SEARCH_PLACE[]>;

        interface API_GET_PLACES_NEARBY {
            /** 조회 반경(m) */
            radiusM : number

            /** 
             * 반경 안 전체 장소 수 ("총 n곳" 표시용, 카카오 집계 합계) 
             * items는 카테고리별 가까운 15곳까지만 담기 때문에 이 값보다 적을 수 있음 
             * */
            totalCount : number

            /** 가까운 순으로 정렬한 주변 장소 (카테고리별 최대 15곳) */
            items : ITEM.PLACE_AROUND[]
        }
    }

    namespace ITEM {
        interface SEARCH_PLACE {
            /** 해당 장소 고유 아이디 */
            externalPlaceId: string;

            /** 해당 장소 이름 */
            name: string;

            /** 해당 장소 주소 */
            address: string;

            /** 해당 장소 지역 */
            district: string;

            /** 해당 장소 카테고리 */
            category: string;

            /** 해당 장소 인근 지하철? */
            subwayLine: string | null;

            /** y 좌표 */
            latitude: number;

            /** x 좌표 */
            longitude: number2;
        }

        interface PLACE_AROUND {
            /** 카카오 장소 고유 ID */
            externalPlaceId : string

            /** 장소명 */
            name : string


            /** 카테고리 (FOOD: 식당, CAFE: 카페, PLAY: 관광명소·문화시설) */
            category : Exclude<PLACE_CATEGORY, "ALL">

            /** 세부 카테고리 (카카오 분류의 두 번째 단계, 예: 일식, 카페, 공원. 없으면 null) */
            categoryDetail : string | null

            /** 도로명 주소 우선, 없으면 지번 주소 */
            address : string

            /** 전화번호 (카카오에 없으면 null) */
            phone : string | null

            /** 위도 */
            latitude : number

            /** 경도 */
            longitude : number

            /** 기준 좌표로부터 직선거리(m) */
            distanceM : number

            /** 보정 도보 시간(분). 직선거리 × 1.3 ÷ 분당 67m 올림, 최소 1분 */
            walkMinutes : number

            /** 카카오맵 장소 페이지 URL (없으면 null) */
            kakaoPlaceUrl : string | null

        }

        /** 카테고리 (FOOD: 식당, CAFE: 카페, PLAY: 관광명소·문화시설) */
        type PLACE_CATEGORY = "ALL" | "CAFE" | "FOOD" | "PLAY";
    }
}

export {};
