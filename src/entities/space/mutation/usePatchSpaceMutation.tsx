import { useMutation } from "@tanstack/react-query"

import { useParams } from "react-router-dom"
import { API_PATCH_SPACE } from "../api/api.patch.space";

// 한국 시간 자정을 기준으로 달력 날짜 차이를 계산한다.
export function meetingDDay(scheduledAt: string, now = Date.now()) {
    const day = (ms: number) => Math.floor((ms + 9 * 60 * 60 * 1000) / 86_400_000);
    return day(Date.parse(scheduledAt)) - day(now);
}

export const usePatchSpaceMeetingMutation = () => {

    const { roomId, meetingId } = useParams();

    const { mutateAsync : EditSpaceMeeting, isPending } = useMutation({
        // 오프라인 저장을 재연결 시점까지 보류하지 않고 화면에서 재시도할 수 있게 한다.
        networkMode: "always",
        mutationKey : [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId, "patch"],
        mutationFn : (params : PARAMS.API_PATCH_SPACE) => API_PATCH_SPACE(roomId as string, params),
        onSuccess(data, _, __, { client }) {
            const { spaceName, meeting } = data;
            const { name, scheduledAt } = meeting;
            client.setQueryData<API_SUCCESS.API_GET_PROFILE>([import.meta.env.VITE_PROFILE_QUERY_KEY, roomId], prev =>
                prev && {
                    ...prev,
                    space: { ...prev.space, name: spaceName },
                    meeting: { ...prev.meeting, name, scheduledAt },
                }
            );
            client.setQueryData<ITEM.HOME>([import.meta.env.VITE_SPACE_QUERY_KEY, roomId, meetingId, "home"], prev =>
                prev && {
                    ...prev,
                    meetingName: name,
                    scheduledAt,
                    spaceName,
                    dDay: meetingDDay(scheduledAt),
                }
            );
        },
    })

    return {
        EditSpaceMeeting,
        isPending
    }
}
