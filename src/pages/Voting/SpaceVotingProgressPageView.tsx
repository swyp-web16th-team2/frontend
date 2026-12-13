import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { HeaderMeetingShare } from "@/widgets/Header/Header.MeetingShare";
import { VotingProgress } from "@/widgets/Voting/Voting.Progress";


const SpaceVotingProgressPageView = () => {
    return (
        <>
            <h1 className="sr-only">약속 장소 후보 투표 방</h1>
            <BackgroundWrapper className="bg-brand50">
                <Inner>
                    <main>
                        <HeaderMeetingShare className="bg-brand50"/>
                        <VotingProgress/>
                    </main>                
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default SpaceVotingProgressPageView