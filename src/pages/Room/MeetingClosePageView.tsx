import { HeaderSpaceRoom } from "@/widgets/Room/Header.SpaceRoom"
import { LayerCloseMeeting } from "@/widgets/Room/Layer.CloseMeeting"

const MeetingClosePageView = () => {
    return (
        <>
            <h1 className="sr-only">해당 모임 종료 페이지</h1>
            <main className="h-full">
                <HeaderSpaceRoom/>
                <div className="h-[calc(100%-48px)]"><LayerCloseMeeting/></div>
            </main>        
        </>
    )
}

export default MeetingClosePageView