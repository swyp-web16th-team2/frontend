import { useSpaceHomeHook } from "@/entities/space/hooks/useSpaceHomeHook";
import { SvgCalrendarDefault2 } from "@/shared/icon/svg.calendar";
import { LayerMapHost, LayerMapMamber } from "@/widgets/Room/Layer.CloseMeeting";
import { MeetingPlaceMapInfo } from "@/widgets/Room/MeetingPlaceMapInfo";

const SpaceRoomMapPageView = () => {

    const { roomInfo } = useSpaceHomeHook();

    

    return (
        <>
            <h1 className="sr-only">약속장소 지도</h1>
            <main className="relative size-full">
                {
                    roomInfo?.status === "ENDED"
                    ? 
                    <section className="flex flex-col h-full justify-center items-center text-center">
                        <SvgCalrendarDefault2/>
                        {
                            roomInfo.isHost ? <LayerMapHost/> : <LayerMapMamber/>
                        }
                    </section>
                    : 
                    <MeetingPlaceMapInfo/>
                }
            </main>
        </>
    )
}

export default SpaceRoomMapPageView
