import { HTTPError } from "ky";
import { Button } from "@/shared/ui/Button"
import { useFormContext, useFormState, useWatch } from "react-hook-form";

import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";
import { usePatchSpaceMeetingMutation } from "@/entities/space/mutation/usePatchSpaceMutation";

export const ButtonSubmitPatchSchedule = ({ hideCallback, analyticsLabel } : { analyticsLabel: string, hideCallback : () => void }) => {

    const { control, handleSubmit, reset } = useFormContext<FORM.SPACE_PATCH_ITEM>();

    const { isDirty, isSubmitting } = useFormState({ control });
    
    const currentSchedule = useWatch({ control, name: "spacePromiseSchedule" });
    const currentMeetingName = useWatch({ control, name: "meetingName" });

    const { EditSpaceMeeting, isPending } = usePatchSpaceMeetingMutation()

    async function OnClickSubmitCallback(params : FORM.SPACE_PATCH_ITEM){
        try {
            
            const data : PARAMS.API_PATCH_SPACE = {
                spaceName: params.spaceName,
                meetingName : params.meetingName,
                scheduledAt : params.spacePromiseSchedule
            }

            const result = await EditSpaceMeeting(data);

            reset({
                spaceName : result.spaceName,
                spacePromiseSchedule : result.meeting.scheduledAt,
                meetingName : result.meeting.name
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
            <Button data-ga-button={analyticsLabel} disabled={isSubmitting || !isDirty || !currentSchedule?.trim() || (currentMeetingName !== undefined && !currentMeetingName.trim())} className="w-full text-text-on-brand bg-brand600" type="submit" onClick={handleSubmit(OnClickSubmitCallback)}>
                {
                    isPending ? <LoadingSpinner className="size-[20px]"/> : "이걸로 할래요"
                }
            </Button>
        </>
    )
}