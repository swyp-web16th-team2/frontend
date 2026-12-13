import type z from "zod";

import type { SpaceCreateSchema, SpaceInfoShema, SpaceMyProfileShema, SpacePatchShchema, SpaceStartingPointSchema, SpaceTasteCollectionShema } from "@/model/model.space"

declare global {
    namespace FORM {
        type SPACE_CREATE_ITEM = z.infer<typeof SpaceCreateSchema>

        type SPACE_MY_PROFILE_ITEM = z.infer<typeof SpaceMyProfileShema>

        type SPACE_INFO_ITEM = z.infer<typeof SpaceInfoShema>

        type SPACE_STARTING_POINT_ITEM = z.infer<typeof SpaceStartingPointSchema>

        type SPACE_TASTE_COLLECTION = z.infer<typeof SpaceTasteCollectionShema>

        type SPACE_PATCH_ITEM = z.infer<typeof SpacePatchShchema>

    }
}

export {}