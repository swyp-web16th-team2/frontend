declare global {
    namespace ITEM {
        /** 저장된 희망 장소 제안 */
        interface PROPOSED_PLACE {
            /** 생성 또는 연결된 후보 장소 ID (UUID) */
            candidateId: string;

            /** 제안 장소 이름 */
            name: string;

            /** 장소 카테고리 (미입력 시 null) */
            category: string;

            /** 제안 장소 주소 */
            address: string;

            /** 인근 지하철역/호선명 (미입력 시 null) */
            subwayLine: string;

            /** 제안 장소 위도 */
            latitude: number;
            /** 제안 장소 경도 */
            longitude: number;

            /** 외부 지도 장소 ID (미입력 시 null) */
            externalPlaceId: string;
        }
    }
}

export {};
