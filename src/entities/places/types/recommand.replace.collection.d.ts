declare global {
    interface RECOMMAND_PLACE_ITEM {

        /** 장소 */
        place : string

        /** 주소 */
        address : string

        /** 지하철 노선 */
        subwayLine : number,

        /** 코멘트 */
        comment : string

        /** x 좌표 */
        placeX : string

        /** y 좌표 */
        placeY : string,

        /** 알림 */
        notice : string,

        /** 알림 타입 */
        noticeType : "member-pick" | "center-pick"
    }

    type API_GET_RECOMMAND_PLACE_COLLECTION = RECOMMAND_PLACE_ITEM[]
}

export {}