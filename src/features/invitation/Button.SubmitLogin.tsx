import { HTTPError } from "ky"

import { useParams } from "react-router-dom"

import { API_POST_LOGIN } from "@/entities/profile/api/api.post.login"
import { Button } from "@/shared/ui/Button"
import { useFormContext, useFormState } from "react-hook-form"
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook"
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

    const { roomId } = useParams();

    const [ errorText, SetErrorText ] = useState("");

    const { handleSubmit, setError, control } = useFormContext<{myPassword : string}>();

    const { isPassword } = useSpaceFormValidataHook();

    const { isSubmitting } = useFormState({control})

    const { spaceInquery } = useSpaceInqueryHook();

    const { navigation } = useNavigateHook();

    async function OnClickLoginCallback({ myPassword } : { myPassword : string }) {
        try {
            const data = { 
                profileId,
                pin : myPassword
            }

            const result = await API_POST_LOGIN(roomId as string, data);
            
            /** 투표 완료 */
            if(spaceInquery?.meeting.isVotingCompleted) {
                switch (spaceInquery?.meeting.status) {
                    case "VOTE_CLOSED" : 
                        if(result.profile.isHost) {
                            navigation(`/space/voting/${roomId}/result/${result.meeting.id}/confirm`);
                        }
                        else {
                            navigation(`/space/voting/${roomId}/result/${result.meeting.id}/wating`);
                        }
                    break;
                
                    default: navigation(`/space/room/${roomId}/${result.meeting.id}`); break;
                }
                // navigation(`/space/room/${roomId}/${result.meeting.id}`)
            }
            else {
                /** 취향 입력 완료함 */
                if(Object.values(result.meeting.myInput).every(el => el)) {
                    
                    switch (spaceInquery?.meeting.status) {
                        case "COLLECTING": navigation(`/space/voting/${roomId}/wating`); break;
                        case "VOTING" : 
                            if(result.meeting.myVoteCompleted) {
                                navigation(`/space/voting/${roomId}/result/${result.meeting.id}/wating`);
                            }   
                            else {
                                navigation(`/space/voting/${roomId}/entrance/${result.meeting.id}`);
                            }
                        break;
                        case "VOTE_CLOSED" : navigation(`/space/room/${roomId}/${result.meeting.id}`); break;
                        // case "VOTE_CLOSED"
                    
                        default: navigation(`/space/room/${roomId}/${result.meeting.id}`); ; break;
                    }
                }
                else {
                    if(result.meeting.status === "VOTING") {
                        if(result.meeting.myVoteCompleted) {
                            navigation(`/space/voting/${roomId}/result/${result.meeting.id}/wating`);
                        }
                        else {
                            navigation(`/space/voting/${roomId}/entrance/${result.meeting.id}`);
                        }
                    }
                    else {
                       navigation(`/space/invitation/${roomId}/form/mytaste`) 
                    }
                    // navigation(`/space/invitation/${roomId}/form/mytaste`)
                }
            }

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
            <Button data-ga-button="프로필 로그인" onClick={handleSubmit(OnClickLoginCallback)} disabled={!isPassword} type="button" className="relative w-full text-text-on-brand bg-brand600">
                {isSubmitting ? <LoadingSpinner className="size-[20px]"/> : "다음"}
                
            </Button>
        </>
    )
}
