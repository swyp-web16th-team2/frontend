import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { LetterCreateSpaceComplete } from "@/widgets/space-create/Letter.CreateSpaceComplete"

const CreateSpaceCompletePageView = () => {

    return (
        <>
            <h1 className="sr-only">모임 생성 완료 페이지</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner className="bg-[#fff]">
                    <main>
                        <LetterCreateSpaceComplete />
                        <div id="portal-snackbar"/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default CreateSpaceCompletePageView