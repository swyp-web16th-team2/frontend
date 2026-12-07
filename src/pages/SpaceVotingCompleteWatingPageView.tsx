import { HeaderSpaceRoom } from "@/widgets/Header/Header.SpaceRoom";
import { VotingCompleteWating } from "@/widgets/Voting/Voting.CompleteWating";

const SpaceVotingCompleteWatingPageView = () => {
    
    return (
        <>
            <h1 className="sr-only">약속 장소 후보 투표 방</h1>
            <div className="relative">
                <HeaderSpaceRoom className="bg-brand50"/>
                <main>
                    <VotingCompleteWating/>
                </main>
            </div>
        </>
    )
}

export default SpaceVotingCompleteWatingPageView