declare global {

    /** 모임에서의 역할 */
    type SPACE_ROLL = "HOST" | "MEMBER"

    interface PROFILE_ITEM {

        /** 프로필 id */
        id : string,

        /** 모임 id */
        spaceId : string,

        /** 닉네임 */
        nickname : string,

        /** 등록한 프로필 이미지 */
        photoUrl? : string,

        /** 비밀번호 */
        password : string,

        /** 모임에서의 역할 */
        roll : SPACE_ROLL,

        /** 프로필 생성일자 */
        createdAt : string,

        /** 스페이스 정보 */
        space : {
            id : string,
            name : string,
            schedule : string,
            expectedMembers : member,
            ownerProfieId : string,
            createdAt : string,
        }
    }

    interface PROFILE_ITEM_PARAM extends SPACE_MY_PROFILE_ITEM {
        myRoll : SPACE_ROLL
    }
}

export {}