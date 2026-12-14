import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { LayerVotingComplete } from "@/widgets/Voting/Layer.VotingComplete"

const SpaceVotingCompletePageView = () => {
    return (
        <>
            <h1 className="sr-only">투표 완료 페이지</h1>
            <BackgroundWrapper>
                <Inner>
                    <main>
                        <LayerVotingComplete/>
                    </main>
                </Inner>
            </BackgroundWrapper>

        </>
    )
}

export default SpaceVotingCompletePageView