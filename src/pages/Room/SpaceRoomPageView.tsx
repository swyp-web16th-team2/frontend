import { useSpaceHomeHook } from "@/entities/space/hooks/useSpaceHomeHook"
import { SvgCalrendarDefault2 } from "@/shared/icon/svg.calendar"
import { HeaderSpaceRoom } from "@/widgets/Room/Header.SpaceRoom"
import { LayerHost, LayerMember } from "@/widgets/Room/Layer.CloseMeeting"

import { SectionPlaceAround } from "@/widgets/Room/Section.PlaceAround"
import { SectionSpaceInfo } from "@/widgets/Room/Section.SpaceInfo"

const SpaceRoomPageView = () => {

    const { roomInfo } = useSpaceHomeHook();

    return (
        <main className="h-full">
            <h1 className="sr-only">모임 방</h1>
            <HeaderSpaceRoom/>
            <div className="h-[calc(100%-48px)] pb-[20px] overflow-y-auto">
                {
                    roomInfo?.status === "ENDED" ? 
                    <section className="flex flex-col h-full justify-center items-center text-center">
                        <SvgCalrendarDefault2/>
                        {
                            roomInfo.isHost ? <LayerHost/> : <LayerMember/>
                        }
                    </section>
                    :
                    <>
                        <div className="mt-[20px]">
                            <SectionSpaceInfo/>
                        </div>
                        <div className="mt-[32px]">
                            <SectionPlaceAround/>
                        </div>
                    </>
                }
            </div>
            <div id="recommad-replace-collection-detail"/>
        </main>
    )
}

export default SpaceRoomPageView