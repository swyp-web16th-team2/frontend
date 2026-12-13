import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { HeaderMeetingShare } from "@/widgets/Header/Header.MeetingShare";
import { VotingWating } from "@/widgets/Voting/Voting.Wating";

const SpaceVotingWatingPageView = () => {
    return (
        <>
            <h1 className="sr-only">투표 대기방(취향 수집)</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner className="bg-[#fff]">
                    <main>
                        <HeaderMeetingShare/>
                        <VotingWating/>
                        <div id="portal-snackbar"/>
                    </main>               
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default SpaceVotingWatingPageView