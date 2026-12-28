import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook"
import { Outlet, useParams } from "react-router-dom"
import { OnlineProfilesContext, useSpaceAccessSocketHook } from "@/entities/space/hooks/useSpaceAccessSocketHook"

export default function SpacePresenceLayout() {
    const { roomId } = useParams()
    const { me, sessionVerified } = useMyProfileHook(true)
    const profileId = sessionVerified && me?.profile?.spaceId === roomId ? me?.profile?.id : null
    const online = useSpaceAccessSocketHook({ profileId: profileId ?? null })

    return (
        <OnlineProfilesContext.Provider value={online}>
            <Outlet />
        </OnlineProfilesContext.Provider>
    )
}
