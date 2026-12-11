import { useParams } from 'react-router-dom';

import { useQuery } from '@tanstack/react-query';

import { API_GET_VOTING_CANDIDATES } from '@/entities/voting/api/api.get.voting.candidates';

export const useVotingCandidatesHook = () => {

    const { roomId, meetingId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "candidates"],
        queryFn : () => API_GET_VOTING_CANDIDATES(roomId as string)
    })

    return {
        candidates : data?.candidates??[],
        isLoading
    }
}