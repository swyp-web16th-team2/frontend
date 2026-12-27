import { useSpaceHomeHook } from "@/entities/space/hooks/useSpaceHomeHook";
import { LayerMapHost, LayerMapMamber } from "@/widgets/Room/Layer.CloseMeeting";
import { MeetingPlaceMapInfo } from "@/widgets/Room/MeetingPlaceMapInfo";

import character from "@/assets/character-bag-right.png"
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error";

const SpaceRoomMapPageView = () => {

    const { roomInfo } = useSpaceHomeHook();

    

    return (
        <>
            <h1 className="sr-only">약속장소 지도</h1>
            <main className="relative size-full">
                {
                    roomInfo?.status === "ENDED"
                    ? 
                    <section className="relative flex flex-col h-full justify-center items-center text-center">
                        <ButtonReportError className="absolute top-[12px] right-0"/>
                        <img className="w-[160px] h-[120px]" src={character} alt="지도에 표시할 약속이 없을시 케릭터 이미지" />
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
