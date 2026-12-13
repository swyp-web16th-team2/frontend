import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { HeaderMeetingShare } from "@/widgets/Header/Header.MeetingShare";
import { VotingEntrance } from '@/widgets/Voting/Voting.Entrance';

const SpaceVotingEntrancePageView = () => {
    return (
        <>
            <h1 className="sr-only">투표 참여하기 (추천 장소 목록) 페이지</h1>

            <BackgroundWrapper className="bg-brand50">
                <Inner>
                    <main>
                        <HeaderMeetingShare className="bg-brand50"/>
                        <VotingEntrance/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default SpaceVotingEntrancePageView
