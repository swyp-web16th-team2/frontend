import { HTTPError } from "ky";
import { useState } from "react";

import { useSpaceHomeHook } from "@/entities/space/hooks/useSpaceHomeHook";
import { useMutationMeeting } from "@/entities/space/mutation/useMutationMeeting";
import { Alert } from "@/shared/ui/Alert";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { Button } from "@/shared/ui/Button";

export const BtnMeetingClose = () => {

    const [ isPopup, SetIspopup ] = useState(false);

    const { roomInfo } = useSpaceHomeHook();

    const { CloseMeeting, isPending } = useMutationMeeting();

    async function OnClickMeetingCloseCallback() {
        try {
            if (isPending || !roomInfo?.isHost || !roomInfo.canEnd) return
            await CloseMeeting(roomInfo)
            SetIspopup(false)
        }
        catch(err) {
            if(err instanceof HTTPError) {
                alert(err.data?.message ?? "약속 종료에 실패했어요.");
            } else {
                alert(err instanceof Error ? err.message : "약속 종료에 실패했어요.");
            }
        }
    }

    return (
        <>
            <Button data-ga-button="오늘의 약속 종료" onClick={() => SetIspopup(true)} className="w-full bg-bg-surface">오늘의 약속 종료</Button>
            {
                isPopup && 
                <BackgroundLayer>
                    <Alert pending={isPending}
                        title="이번 약속을 종료할까요?" 
                        contents={`종료하면 멤버 홈에서도 약속 정보가 사라져요.\n오늘 약속은 다음 날 부터 히스토리에서 확인할 수 있어요!`}
                        cancelBtnText="취소"
                        submitBtnText={"약속 종료하기"}
                        cancenCallback={() => SetIspopup(false)}
                        submitCallback={OnClickMeetingCloseCallback}
                    />
                </BackgroundLayer>
            }
        </>
    )
}
