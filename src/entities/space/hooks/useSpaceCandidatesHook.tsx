import { useParams } from 'react-router-dom';

import { useQuery } from '@tanstack/react-query';

import { API_GET_SPACE_CANDIDATES } from '@/entities/space/api/api.get.space.candidates';

export const useSpaceCandidatesHook = () => {

    const { roomId, meetingId } = useParams();

    const { data, isLoading } = useQuery({
        queryKey : [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "candidates"],
        queryFn : () => API_GET_SPACE_CANDIDATES(roomId as string)
    })

    return {
        candidates : data?.candidates??[],
        isLoading
    }
}