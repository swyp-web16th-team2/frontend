import { HeaderSpaceRoom } from "@/widgets/Header/Header.SpaceRoom";
import { VotingProgress } from "@/widgets/Voting/Voting.Progress";

const SpaceVotingProgressPageView = () => {
    return (
        <>
            <h1 className="sr-only">약속 장소 후보 투표 방</h1>
            <HeaderSpaceRoom className="bg-brand50"/>
            <main>
                <VotingProgress/>
            </main>
        </>
    )
}

export default SpaceVotingProgressPageView