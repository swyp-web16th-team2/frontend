import { HeaderSpaceRoom } from "@/widgets/Header/Header.SpaceRoom";
import { VotingEntrance } from '@/widgets/Voting/Voting.Entrance';

const SpaceVotingEntrancePageView = () => {
    return (
        <>
            <h1 className="sr-only">투표 참여하기 (추천 장소 목록) 페이지</h1>
            <div>
                <HeaderSpaceRoom className="bg-brand50"/>
                <main>
                    <VotingEntrance/>
                </main>
            </div>
        </>
    )
}

export default SpaceVotingEntrancePageView
