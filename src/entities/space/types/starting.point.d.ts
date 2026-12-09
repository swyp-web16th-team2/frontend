declare global {
    namespace ITEM {
        /** 저장된 출발 위치 */
        interface STARTING_POINT {
            /** 출발 위치 이름/지점명 */
            name :	string

            /** 출발 위치 주소 */
            address : string

            /** 출발 위치 위도 */
            latitude :	number

            /** 출발 위치 경도 */
            longitude :	number

            /** 출발 위치 마지막 저장 시각 (ISO 8601 UTC) */
            completedAt : string
        }
    }
}

export {}