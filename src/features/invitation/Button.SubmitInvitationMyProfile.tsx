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

            if(result.meeting.status === "CONFIRMED") {
                navigation(`/space/room/${roomId}/${result.meeting.id}`)
            }
            else {
               navigation(`/space/invitation/${roomId}/form/mytaste`) 
            }

            // navigation(`/space/invitation/${roomId}/form/mytaste`)
        }
        catch(err) {
            if(err instanceof HTTPError) {
                console.log(err.data, "??")
            }
            
            // alert("알수없는 에러")
        }
    }

    return (
        <Button onClick={OnClickSubmitCallback} type="button" disabled={!isNextMyProfile} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>다음</Button>   
    )
}