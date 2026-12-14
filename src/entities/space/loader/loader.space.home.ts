import { queryclient } from "@/app/provider/QueryProvider";
import { API_GET_SPACE_HOME } from "@/entities/space/api/api.get.space.home";
import { AddSpaceMeetingHistory } from "@/entities/space/lib/spaceMeetingHistory";

export async function LoaderSpaceHome(roomId: string) {
    const home = await queryclient.query({
        queryKey: [import.meta.env.VITE_SPACE_QUERY_KEY, "home", roomId],
        queryFn: () => API_GET_SPACE_HOME(roomId),
        staleTime: 0,
    });

    if (home.meetingId) {
        try {
            await AddSpaceMeetingHistory(home, true);
        } catch (error) {
            console.error("Failed to save meeting history", error);
        }
    }

    return home;
}
