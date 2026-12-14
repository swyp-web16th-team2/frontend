import { HeaderSpaceRoom } from "@/widgets/Header/Header.SpaceRoom"

import { SectionPlaceAround } from "@/widgets/Room/Section.PlaceAround"
import { SectionSpaceInfo } from "@/widgets/Room/Section.SpaceInfo"

const SpaceRoomPageView = () => {

    return (
        <main className="h-full">
            <h1 className="sr-only">모임 방</h1>
            <HeaderSpaceRoom/>
            <div className="h-[calc(100%-48px)] pb-[20px] overflow-y-auto">
                <div className="mt-[20px]">
                    <SectionSpaceInfo/>
                </div>
                <div className="mt-[32px]">
                    <SectionPlaceAround/>
                </div>
            </div>
            <div id="recommad-replace-collection-detail"/>
        </main>
    )
}

export default SpaceRoomPageView