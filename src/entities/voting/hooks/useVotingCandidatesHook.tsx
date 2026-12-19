import { useParams } from 'react-router-dom';

import { useQuery, useQueryClient } from '@tanstack/react-query';

import { API_GET_VOTING_CANDIDATES } from '@/entities/voting/api/api.get.voting.candidates';

export const useVotingCandidatesHook = () => {

    const { roomId, meetingId } = useParams();

    const client = useQueryClient();
    const queryKey = [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "candidates"];
    const { data, isLoading, isFetching, refetch } = useQuery({
        queryKey,
        queryFn : () => API_GET_VOTING_CANDIDATES(roomId as string)
    })

    async function applyVotingClose(closed: API_SUCCESS.API_POST_VOTING_CLOSE) {
        if (closed.meetingId !== meetingId || !closed.result) {
            await refetch();
            return;
        }
        // 마감 전에 시작한 조회가 최종 집계를 덮어쓰지 않게 한다.
        await client.cancelQueries({ queryKey, exact: true });
        const updated = client.setQueryData<API_SUCCESS.API_GET_SPACE_CANDIDATES>(queryKey, previous =>
            previous?.meetingId === meetingId ? {
                ...previous,
                meetingStatus: closed.meetingStatus,
                votingEndedAt: closed.votingEndedAt,
                result: closed.result,
                canCloseVoting: false,
            } : undefined
        );
        if (!updated) await refetch();
    }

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
        applyVotingClose,
        isFetching,
        meetingStatus: data?.meetingId === meetingId ? data?.meetingStatus : undefined,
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
