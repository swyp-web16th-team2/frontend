import { useSpaceFormValidataHook } from "@/entities/space/hooks/useSpaceFormValidataHook";
import { useSpaceMutation } from "@/entities/space/mutation/useSpaceMutation";
import { useFileUploadMutation } from "@/entities/upload/hooks/useFileUploadMutation";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";

import { Button } from "@/shared/ui/Button";
import { useFormContext } from "react-hook-form";
import { useParams } from "react-router-dom";

export const ButtonSubmitInvitationMyProfile = () => {

    const { getValues } = useFormContext<FORM.SPACE_MY_PROFILE_ITEM>();

    const { isNextMyProfile } = useSpaceFormValidataHook();

    const { navigation } = useNavigateHook();

    const { roomId } = useParams();

    const { CreateInvitationProfile } = useSpaceMutation();

    const { UploadProfileImg } = useFileUploadMutation();

    async function OnClickSubmitCallback() {
        if(!isNextMyProfile) return 

        try {
            const { myNickname, myPassword, myProfileImg } = getValues();

            const profileImg = myProfileImg ? await UploadProfileImg(myProfileImg as FormData) : null

            const data = {
                nickname : myNickname,
                pin : myPassword,
                photoUrl : profileImg??null
            } as PARAMS.API_POST_INVITATION_PROFILE

            await CreateInvitationProfile(data);

            navigation(`/space/invitation/${roomId}/form/mytaste`)
        }
        catch(err) {
            console.log(err, "??")
            alert("알수없는 에러")
        }
    }

    return (
        <Button onClick={OnClickSubmitCallback} type="button" disabled={!isNextMyProfile} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>다음</Button>   
    )
}