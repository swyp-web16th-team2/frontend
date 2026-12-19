import { useQueryClient } from "@tanstack/react-query"
import { refreshSession, sessionRoute } from "./sessionRoute"
import { API_POST_INVITATION_PROFILE } from "@/entities/profile/api/api.post.invitation.profile";
import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { API_POST_PROFILE_IMG } from "@/entities/upload/api/api.profile.img";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";

import { Button } from "@/shared/ui/Button";
import { HTTPError } from "ky";
import { useFormContext } from "react-hook-form";
import { useParams } from "react-router-dom";

export const ButtonSubmitInvitationMyProfile = () => {

    const { getValues } = useFormContext<FORM.SPACE_MY_PROFILE_ITEM>();

    const { isNextMyProfile } = useSpaceFormValidataHook();

    const { navigation } = useNavigateHook();

    const client = useQueryClient();
    const { roomId } = useParams();

    async function OnClickSubmitCallback() {
        if(!isNextMyProfile) return 

        try {
            const { myNickname, myPassword, myProfileImg } = getValues();

            const profileImg = myProfileImg ? await API_POST_PROFILE_IMG(myProfileImg as FormData) : null

            const data = {
                nickname : myNickname,
                pin : myPassword,
                photoUrl : profileImg??null
            } as PARAMS.API_POST_INVITATION_PROFILE

            const result = await API_POST_INVITATION_PROFILE(roomId as string, data);
            await refreshSession(client, result.spaceId)
            navigation(sessionRoute(result.spaceId, result.meeting, "new"))
        }
        catch(err) {
            if(err instanceof HTTPError) {
                alert(`${err.data.code}\n\n${err.data.message}`);
            }
            
            // alert("알수없는 에러")
        }
    }

    return (
        <Button data-ga-button="초대 프로필 제출" onClick={OnClickSubmitCallback} type="button" disabled={!isNextMyProfile} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>다음</Button>
    )
}