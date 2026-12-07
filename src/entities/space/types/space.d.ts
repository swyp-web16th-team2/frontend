import type z from "zod"
import type { SpaceCreateSchema, SpaceInfoShema, SpaceMyProfileShema, SpaceStartingPointSchema, SpaceUserShema, SpaceTasteCollectionShema } from "@/model/model.space"

declare global {
    type SPACE_CREATE_ITEM = z.infer<typeof SpaceCreateSchema>

    type SPACE_MY_PROFILE_ITEM = z.infer<typeof SpaceMyProfileShema>

    type SPACE_INFO_ITEM = z.infer<typeof SpaceInfoShema>

    type SPACE_STARTING_POINT_ITEM = z.infer<typeof SpaceStartingPointSchema>

    type SPACE_TASTE_COLLECTION = z.infer<typeof SpaceTasteCollectionShema>


    interface SPACE_ITEM_PARAM extends SPACE_INFO_ITEM {
        ownerId : string,
        members : {}[]
    }

    interface SPACE_ITEM {
        id : string
        name : string
        schedule : string
        expectedMembers : string
        ownerProfileId : string
        createdAt : string
        profiles : string[]
    }
}

export {}