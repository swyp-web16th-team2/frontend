declare global {
    namespace API_SUCCESS {
        type API_GET_SEARCH_PLACE = RESPONSE_LIST_MODEL<ITEM.SEARCH_PLACE[]>;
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
    }

    interface SEARCH_PLACE_ITEM {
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
}

export {};
