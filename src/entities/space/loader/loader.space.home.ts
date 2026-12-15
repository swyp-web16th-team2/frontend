import { redirect } from "react-router-dom";

import { queryclient } from "@/app/provider/QueryProvider";
import { API_GET_SPACE_HOME } from "@/entities/space/api/api.get.space.home";
import { AddSpaceMeetingHistory } from "@/entities/space/lib/spaceMeetingHistory";

export async function LoaderSpaceHome(roomId: string, meetingId : string) {
    const data = await queryclient.query({
        queryKey: [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "home"],
        queryFn: () => API_GET_SPACE_HOME(roomId),
        staleTime: 0,
    });

    await AddSpaceMeetingHistory(data);

    if (data.status === "ENDED") {
        return redirect(`/space/room/${data.spaceId}/${data.meetingId}/close`);
    }
}
