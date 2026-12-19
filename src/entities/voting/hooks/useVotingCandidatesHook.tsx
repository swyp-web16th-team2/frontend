import { useParams } from 'react-router-dom';

import { useQuery } from '@tanstack/react-query';

import { API_GET_VOTING_CANDIDATES } from '@/entities/voting/api/api.get.voting.candidates';

export const useVotingCandidatesHook = () => {

    const { roomId, meetingId } = useParams();

    const { data, isLoading, refetch } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "candidates"],
        queryFn : () => API_GET_VOTING_CANDIDATES(roomId as string)
    })

    const result = data?.result;
    const winningCandidates = (data?.candidates ?? [])
        .filter(candidate => result?.winningCandidateIds.includes(candidate.id))
        .map(candidate => ({
            ...candidate,
            voteCount: result?.candidates.find(
                tally => tally.candidateId === candidate.id
            )?.voteCount,
        }));
    const voteCounts = winningCandidates.flatMap(({ voteCount }) =>
        voteCount === undefined ? [] : [voteCount]
    );
    const highestVoteCount = Math.max(...voteCounts);
    const topVoteStatus = voteCounts.filter(count => count === highestVoteCount).length > 1
        ? '공동 1위'
        : '최다 득표';

    return {
        candidates : data?.candidates??[],
        votingEndsAt: data?.votingEndsAt,
        allMembersVoted : data?.allMembersVoted,
        canCloseVoting : data?.canCloseVoting,
        submittedBallotCount : data?.submittedBallotCount??0,
        RefetchCandidates : refetch,
        winningCandidates: winningCandidates.map(candidate => ({
            ...candidate,
            voteStatus: candidate.voteCount === highestVoteCount ? topVoteStatus : "",
        })) as (ITEM.CANDIDATES & { voteStatus : "공동1위" | "최다득표" | ""})[],
        isLoading
    }
}
