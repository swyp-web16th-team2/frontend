import { HTTPError } from "ky";
import { useFormContext, useFormState, useWatch } from "react-hook-form"
import { Button } from "@/shared/ui/Button"
import { API_POST_PROFILE_IMG } from "@/entities/upload/api/api.profile.img";
import { usePatchProfileMutation } from "@/entities/profile/mutation/usePatchProfileMutation";
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";

export const ButtonSubmitPatchMyProfile = ({ hideCallback } : { hideCallback : () => void }) => {

    const { control, handleSubmit, reset } = useFormContext<SPACE_MY_PROFILE_PATCH_ITEM>();

    const { isDirty, isSubmitting } = useFormState({ control });
    
    const currentMyNickname = useWatch({ control, name: "myNickname" });

    const { EditMyProfile, isPending } = usePatchProfileMutation()

    async function OnClickSubmitCallback({ myNickname, myProfileImg } : SPACE_MY_PROFILE_PATCH_ITEM) {
        try {
            
            const profileImg = myProfileImg instanceof FormData
                ? await API_POST_PROFILE_IMG(myProfileImg)
                : myProfileImg ?? null;

            const data : PARAMS.API_PATCH_MY_PROFILE = {
                nickname : myNickname,
                photoUrl : profileImg
            }

            const { profile } = await EditMyProfile(data);

            reset({
                myNickname : profile.nickname,
                myProfileImg : profile.photoUrl ?? undefined
            });

            hideCallback();
        }
        catch(err) {
            if(err instanceof HTTPError) {
                alert(`${err.data.code}\n\n${err.data.message}`);
            }
        }
        
    }

    return (
        <>
            <Button data-ga-button="프로필 수정 저장" disabled={isSubmitting || !isDirty || !currentMyNickname?.trim()} className="w-full text-text-on-brand bg-brand600" type="submit" onClick={handleSubmit(OnClickSubmitCallback)}>
                {
                    isPending ? <LoadingSpinner className="size-[20px]"/> : "이걸로 할래요"
                }
                
            </Button>
        </>
    )
}
