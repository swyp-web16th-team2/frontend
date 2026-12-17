import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error"
import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { VotingCompleteResult } from "@/widgets/Voting/Voting.CompleteResult"

const SpaceVotingCompleteResultPageView = () => {
    return (
        <>
            <h1 className="sr-only">투표 완료 결과 페이지</h1>
            <BackgroundWrapper className="brand50-bg">
                <Inner>
                    <main>
                        <div className="flex justify-end items-center w-full h-[52px]">
                            <ButtonReportError/>
                        </div>
                        <VotingCompleteResult/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default SpaceVotingCompleteResultPageView