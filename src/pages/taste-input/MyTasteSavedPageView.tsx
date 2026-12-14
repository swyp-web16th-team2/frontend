import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { LayerMyTasteSave } from "@/widgets/taste-input/Layer.MyTasteSave"

const MyTasteSavedPageView = () => {

    return (
        <>
            <h1 className="sr-only">내 출발장소 및 취향 저장 완료</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner className="bg-[#fff]">
                    <main>
                        <LayerMyTasteSave/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default MyTasteSavedPageView