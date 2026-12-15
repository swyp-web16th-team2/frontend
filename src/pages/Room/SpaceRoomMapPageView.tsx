import { MeetingPlaceMapInfo } from "@/widgets/Room/MeetingPlaceMapInfo";

const SpaceRoomMapPageView = () => {

    return (
        <>
            <h1 className="sr-only">약속장소 지도</h1>
            <main className="relative size-full">
                <MeetingPlaceMapInfo/>
            </main>
        </>
    )
}

export default SpaceRoomMapPageView
