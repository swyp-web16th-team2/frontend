import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error"
import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { LetterCreateSpaceComplete } from "@/widgets/space-create/Letter.CreateSpaceComplete"

const CreateSpaceCompletePageView = () => {

    return (
        <>
            <h1 className="sr-only">모임 생성 완료 페이지</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner>
                    <main className="relative min-h-dvh">
                        <div className="absolute top-0 left-0 flex justify-end items-center w-full h-[48px] z-6">
                            <ButtonReportError/>
                        </div>
                        <LetterCreateSpaceComplete />
                        <div id="portal-snackbar"/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default CreateSpaceCompletePageView