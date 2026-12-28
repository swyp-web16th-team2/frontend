import { useSpaceHomeHook } from "@/entities/space/hooks/useSpaceHomeHook"
import { HeaderSpaceRoom } from "@/widgets/Room/Header.SpaceRoom"
import { LayerHost, LayerMember } from "@/widgets/Room/Layer.CloseMeeting"

import { SectionPlaceAround } from "@/widgets/Room/Section.PlaceAround"
import { SectionSpaceInfo } from "@/widgets/Room/Section.SpaceInfo"

import character from "@/assets/character-bag-left.png"

const SpaceRoomPageView = () => {

    const { roomInfo } = useSpaceHomeHook(true);

    return (
        <main className="h-full">
            <h1 className="sr-only">모임 방</h1>
            <HeaderSpaceRoom/>
            <div className="h-[calc(100%-48px)] pb-[20px] overflow-y-auto">
                {
                    roomInfo?.status === "VOTE_CLOSED" ?
                    <section className="flex h-full flex-col items-center justify-center text-center" role="status">
                        <h2 className="text-title-b">투표가 종료됐어요!</h2>
                        <p className="mt-[12px] text-text-secondary">리더가 장소를 확정하면 결과를 확인할 수 있어요!</p>
                    </section>
                    : roomInfo?.status === "ENDED" ?
                    <section className="flex flex-col h-full justify-center items-center text-center">
                        <img className="w-[160px] h-[120px]" src={character} alt="예정된 약속이 없을때 케릭터 이미지" />
                        {
                            roomInfo.isHost ? <LayerHost/> : <LayerMember meetingName={roomInfo.meetingName}/>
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