import type { SpaceMyProfilePatchSchema } from "@/model/model.space"
import type z from "zod"

declare global {

    type SPACE_MY_PROFILE_PATCH_ITEM = z.infer<typeof SpaceMyProfilePatchSchema>
}

export {}