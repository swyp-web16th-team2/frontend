import { Outlet } from "react-router-dom"

import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { FooterSpaceRoom } from "@/widgets/Room/Footer.SpaceRoom"
import { useIndexedDBHook } from "@/entities/space/hooks/useIndexedDBHook"

import { PopupSurvey } from "@/features/Popup.Survey"


export const SpaceRoomWrapper = () => {

    const {} = useIndexedDBHook();

    return (
        <BackgroundWrapper>
            <Inner className="relative flex flex-col h-dvh overflow-hidden">
                <>
                    <div className="h-[calc(100%-102px)]">
                        <Outlet/>    
                    </div>
                    <PopupSurvey/>
                    <FooterSpaceRoom/>
                </>
            </Inner>
        </BackgroundWrapper>
    )
}