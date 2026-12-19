import { useQueryClient } from "@tanstack/react-query"
import { refreshSession, sessionRoute } from "./sessionRoute"
import { HTTPError } from "ky"

import { useParams } from "react-router-dom"

import { API_POST_LOGIN } from "@/entities/profile/api/api.post.login"
import { Button } from "@/shared/ui/Button"
import { useFormContext, useFormState } from "react-hook-form"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"
import { useState } from "react"
import { SnackBar } from "@/shared/ui/SnackBar"
import { SvgInfoEmpty } from "@/shared/icon/svg.info"
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner"
import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook"

interface BUTTON_SUBMIT_LOGIN {
    profileId : string
}

export const ButtonSubmitLogin = ({ profileId } : BUTTON_SUBMIT_LOGIN) => {

    const client = useQueryClient();
    const { roomId } = useParams();

    const [ errorText, SetErrorText ] = useState("");

    const { handleSubmit, setError, control } = useFormContext<{myPassword : string}>();

    const { isPassword } = useSpaceFormValidataHook();

    const { isSubmitting } = useFormState({control})

    const { navigation } = useNavigateHook();

    async function OnClickLoginCallback({ myPassword } : { myPassword : string }) {
        try {
            const data = { 
                profileId,
                pin : myPassword
            }

            const result = await API_POST_LOGIN(roomId as string, data);
            await refreshSession(client, result.spaceId)
            navigation(sessionRoute(result.spaceId, result.meeting, result.profile.isHost ? "host" : "member"))
        }
        catch(err) {
            if(err instanceof HTTPError)  {
                switch (err.data.code) {
                    case "INVALID_PIN":
                        setError("myPassword", {message : "비밀번호를 다시 입력해 주세요."});
                    break;
                
                    default:
                        setError("myPassword", {message :err.data.message});
                        break;
                }
                SetErrorText("비밀번호가 일치하지 않습니다.");
                const timer = setTimeout(() => {
                    SetErrorText("");
                    clearTimeout(timer);
                },2000)
            }
        }
    }

    return (
        <>
        {
            errorText && <SnackBar icon={<SvgInfoEmpty/>} className="absolute top-[-60px]" contents={errorText} /> 
        }
            <Button data-ga-button="프로필 로그인" onClick={handleSubmit(OnClickLoginCallback)} disabled={!isPassword || isSubmitting} type="button" className="relative w-full text-text-on-brand bg-brand600">
                {isSubmitting ? <LoadingSpinner className="size-[20px]"/> : "다음"}
                
            </Button>
        </>
    )
}
