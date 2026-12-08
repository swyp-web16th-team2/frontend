declare global {
    interface SPACE_INQUERY {
        /** 모임 식별 아이디 */
        spaceId : string

        /** 모임 명 */
        spaceName : string

        /** 모임장 닉네임 */
        hostNickname : string

        /** 약속 정보 */
        meeting: {

            /** 약속 고유 키 */
            id : string

            /** 약속 명 */
            name : string

            /** 약속 날짜 */
            scheduledAt : string

            /** 약속 인원 */
            expectedMembers: number,

            /** 현재 멤버 */
            currentMembers: number,

            /** 정원 초과 여부 */
            isFull: boolean,

            /** 약속 상태 */
            status : string
        }
    }
}

export {}