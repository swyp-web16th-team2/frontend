import { HTTPError } from "ky"

import { useParams } from "react-router-dom"

import { queryclient } from "@/app/provider/QueryProvider"
import { API_GET_MY_PROFILE } from "@/entities/profile/api/api.get.my.profile"
import { API_POST_LOGIN } from "@/entities/profile/api/api.post.login"
import { Button } from "@/shared/ui/Button"
import { useFormContext, useFormState } from "react-hook-form"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"
import { useState } from "react"
import { SnackBar } from "@/shared/ui/SnackBar"
import { SvgInfoEmpty } from "@/shared/icon/svg.info"
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner"

interface BUTTON_SUBMIT_LOGIN {
    profileId : string
}

function getLoginRedirectPath(
    roomId: string,
    result: API_SUCCESS.API_POST_SPACE_LOGIN,
): string {
    const { meeting, profile } = result;

    if (meeting.status === "VOTING") {
        return meeting.myVoteCompleted
            ? `/space/voting/${roomId}/result/${meeting.id}/wating`
            : `/space/voting/${roomId}/entrance/${meeting.id}`;
    }

    if (meeting.status === "VOTE_CLOSED") {
        return profile.isHost
            ? `/space/voting/${roomId}/result/${meeting.id}/confirm`
            : `/space/voting/${roomId}/result/${meeting.id}/wating`;
    }

    if (
        meeting.isVotingCompleted ||
        meeting.status === "CONFIRMED" ||
        meeting.status === "ENDED"
    ) {
        return `/space/room/${roomId}/${meeting.id}`;
    }

    const hasCompletedInput = Object.values(meeting.myInput).every(Boolean);
    return hasCompletedInput
        ? `/space/voting/${roomId}/wating`
        : `/space/invitation/${roomId}/form/mytaste`;
}

export const ButtonSubmitLogin = ({ profileId } : BUTTON_SUBMIT_LOGIN) => {

    const { roomId } = useParams();

    const [ errorText, SetErrorText ] = useState("");

    const { handleSubmit, setError, control } = useFormContext<{myPassword : string}>();

    const { isSubmitting } = useFormState({control})

    const { navigation } = useNavigateHook();

    async function OnClickLoginCallback({ myPassword } : { myPassword : string }) {
        try {
            const data = { 
                profileId,
                pin : myPassword
            }

            const result = await API_POST_LOGIN(roomId as string, data);

            // 재입장 시 이전 프로필·공간·참여자 캐시가 남아있으면 대기방 권한(isHost)과 투표 현황이 어긋날 수 있어 갱신한다.
            queryclient.removeQueries({ queryKey: [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId] });
            queryclient.removeQueries({ queryKey: [import.meta.env.VITE_SPACE_QUERY_KEY, roomId] });
            queryclient.removeQueries({ queryKey: [import.meta.env.VITE_SPACE_PROFILES_QUERY_KEY, roomId] });
            try {
                await queryclient.fetchQuery({
                    queryKey: [import.meta.env.VITE_PROFILE_QUERY_KEY, roomId],
                    queryFn: API_GET_MY_PROFILE,
                });
            } catch {
                // 로그인 세션은 이미 발급됐으므로 /api/me 선조회가 실패해도 목적지 페이지의 훅·로더가 재조회하도록 이동한다.
            }

            navigation(getLoginRedirectPath(roomId as string, result));

        }
        catch(err) {
            if(err instanceof HTTPError)  {
                switch (err.data?.code) {
                    case "INVALID_PIN":
                        setError("myPassword", {message : "비밀번호를 다시 입력해 주세요."});
                        SetErrorText("비밀번호가 일치하지 않습니다.");
                        break;

                    default:
                        setError("myPassword", {message : err.data?.message ?? "로그인에 실패했습니다."});
                        SetErrorText(err.data?.message ?? "로그인에 실패했습니다.");
                        break;
                }
            } else {
                SetErrorText("네트워크 오류가 발생했습니다. 다시 시도해 주세요.");
            }
            const timer = setTimeout(() => {
                SetErrorText("");
                clearTimeout(timer);
            },2000)
        }
    }

    return (
        <>
        {
            errorText && <SnackBar icon={<SvgInfoEmpty/>} className="absolute top-[-60px]" contents={errorText} /> 
        }
            <Button onClick={handleSubmit(OnClickLoginCallback)} type="button" className="relative w-full text-text-on-brand bg-brand600">
                {isSubmitting ? <LoadingSpinner className="size-[20px]"/> : "다음"}
                
            </Button>
        </>
    )
}
