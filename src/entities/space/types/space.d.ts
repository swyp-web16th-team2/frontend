import type z from "zod"
import type { SpaceCreateSchema, SpaceInfoShema, SpaceMyProfileShema, SpaceStartingPointSchema, SpaceUserShema, SpaceTasteCollectionShema } from "@/model/model.space"

declare global {
    type SPACE_CREATE_ITEM = z.infer<typeof SpaceCreateSchema>

    type SPACE_MY_PROFILE_ITEM = z.infer<typeof SpaceMyProfileShema>

    type SPACE_INFO_ITEM = z.infer<typeof SpaceInfoShema>

    type SPACE_STARTING_POINT_ITEM = z.infer<typeof SpaceStartingPointSchema>

    type SPACE_TASTE_COLLECTION = z.infer<typeof SpaceTasteCollectionShema>

    interface API_POST_SPACE_CREATE_PARAMS {
        /** 약속이름 */
        spaceName : string,

        /** 약속 시간 : new Date().toISOString() */
        scheduledAt : string,

        /** 약속 총원 */
        expectedMembers : number

        /** 모임장 정보 */
        host : {
            /** 모임장 닉네임 */
            nickname : string,

            /** 모임 입장 비밀번호 */
            pin : string,

            /** 모임장 프로필 이미지 */
            photoUrl : string | null
        }
    }
    interface SPACE_ITEM_PARAM extends SPACE_INFO_ITEM {
        ownerId : string,
        members : {}[]
    }

    type SPACE_STATUS = "COLLECTING" | "VOTING" | "VOTE_CLOSED" | "CONFIRMED" | "ENDED"

    interface SPACE_ITEM {
        /** 모임 고유 ID */
        spaceId : string,

        /** 모임 이름 */
        spaceName: string,

        /** 약속 정보 */
        meeting: {
            /** 약속 고유 ID */
            id: string,
            /** 약속 이름 */
            name: string,

            /** 약속 시간 : new Date().toISOString() */
            scheduledAt: string,

            /** 약속 총원 */
            expectedMembers: 8,

            /** 현재 약속 멤버 */
            currentMembers: 1,

            /** 현재 약속 상태 */
            status: SPACE_STATUS
        },
        profile: {
            /** 유저 식별 ID */
            id: string,

            /** 유저 닉네임 */
            nickname: string,

            /** 유저 프로필 이미지 */
            photoUrl: string | null,

            /** 호스트 여부 */
            isHost: boolean
        }
    }

    /** 모임 공간 및 초기 생성 성공 */
    type SUCCESS_API_POST_SPACE_CREATE = SPACE_ITEM;

}

export {}