import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"
import { FormLoopCreateSpace } from "@/features/space-form/Form.LoopCreateSpace"

import { HeaderCreateSpaceForm } from "@/widgets/space-create/Header.CreateSpaceForm"

const SpaceRoomCreateFormPageView = () => {

    return (
        <>
            <h1 className="sr-only">새 약속 생성 페이지</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner className="bg-[#fff]">
                    <main className="relative">
                        <HeaderCreateSpaceForm paginationLength={3}/>
                        <FormLoopCreateSpace/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default SpaceRoomCreateFormPageView