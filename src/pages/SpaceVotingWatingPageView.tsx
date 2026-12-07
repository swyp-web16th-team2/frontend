import { HeaderSpaceRoom } from "@/widgets/Header/Header.SpaceRoom";
import { VotingWating } from "@/widgets/Voting/Voting.Wating";

const SpaceVotingWatingPageView = () => {
    return (
        <>
            <h1 className="sr-only">투표 대기방(취향 수집)</h1>
            <HeaderSpaceRoom/>
            <main>
                <VotingWating/>
            </main>
        </>
    )
}

export default SpaceVotingWatingPageView