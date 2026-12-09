import { VotingCompleteResult } from "@/widgets/Voting/Voting.CompleteResult"

const SpaceVotingCompleteResultPageView = () => {
    return (
        <>
            <h1 className="sr-only">투표 완료 결과 페이지</h1>
            <div className="w-full h-[52px]"></div>
            <main>
                <VotingCompleteResult/>
            </main>
        </>
    )
}

export default SpaceVotingCompleteResultPageView