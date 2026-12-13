import { Outlet } from "react-router-dom"

import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { FooterSpaceRoom } from "@/widgets/Footer.SpaceRoom"
import { useIndexedDBHook } from "@/entities/space/hooks/useIndexedDBHook"

export const SpaceRoomWrapper = () => {

    const {} = useIndexedDBHook();

    return (
        <BackgroundWrapper>
            <Inner className="relative flex flex-col h-dvh overflow-hidden">
                <>
                    <main className="h-[calc(100%-102px)]">
                        <Outlet/>    
                    </main>
                    <FooterSpaceRoom/>
                </>
            </Inner>
        </BackgroundWrapper>
    )
}