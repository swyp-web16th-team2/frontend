import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper";
import { Inner } from "@/shared/ui/Inner";
import { HeaderMeetingShare } from "@/widgets/Header/Header.MeetingShare";
import { VotingCompleteWating } from "@/widgets/Voting/Voting.CompleteWating";

const SpaceVotingCompleteWatingPageView = () => {

    return (
        <>
            <h1 className="sr-only">약속 장소 후보 투표 방</h1>
            <BackgroundWrapper className="bg-brand50">
                <Inner>
                    <main className="relative">
                        <HeaderMeetingShare className="bg-brand50"/>
                        <VotingCompleteWating/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default SpaceVotingCompleteWatingPageView