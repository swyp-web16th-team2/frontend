
import { queryclient } from "@/app/provider/QueryProvider";
import { API_GET_SPACE_HOME } from "@/entities/space/api/api.get.space.home";

export async function LoaderSpaceHome(roomId: string, meetingId : string) {
    await queryclient.query({
        queryKey: [import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "home"],
        queryFn: () => API_GET_SPACE_HOME(roomId),
    });
}
