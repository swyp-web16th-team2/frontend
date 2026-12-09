import { useState } from "react";

import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { Button } from "@/shared/ui/Button";
import { Alert } from "@/shared/ui/Alert";
import { LoadingView } from "@/shared/ui/LoadingView";
import { Portal } from "@/shared/ui/Portal";
// import { useNavigateHook } from "@/shared/hooks/useNavigateHook";
// import { useProfileHook } from "@/entities/profile/hooks/useProfileHook";
// import { useSpaceHook } from "@/entities/space/hooks/useSpaceHook";

export const BtnStartVoting = ({ disabled } : { disabled? : boolean }) => {

    const [ isSubmit, SetIsSubmit ] = useState(false);

    const [ isLoading, SetIsLoading ] = useState(false);

    // const { navigation } = useNavigateHook();

    // const { spaceInfo } = useSpaceHook();

    // const { profile } = useProfileHook();

    async function OnClickSubmitCallback() {
        SetIsSubmit(false);
        SetIsLoading(true);
        alert("투표 시작하기")
        // navigate(`/space/voting/모임방아이디/프로필아이디/entrance`)
    }
    
    return (
        <>

        <Button onClick={() => SetIsSubmit(true)} disabled={disabled} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>투표 시작하기</Button>
        
        {
            isSubmit &&
            <BackgroundLayer>
                <Alert 
                    title="지금 투표를 시작할까요?"
                    contents={`지금까지 모인 취향으로 장소 후보를 정해요.\n투표 시작 후 입장한 멤버는 취향 입력을 건너뛰고\n바로 투표에 참여해요.`}
                    cancelBtnText="조금만 더 기다리기"
                    submitBtnText="투표 시작하기"
                    cancenCallback={() => SetIsSubmit(false)}
                    submitCallback={OnClickSubmitCallback}
                />
            </BackgroundLayer>
        }

        {
            isLoading &&
            <Portal>
                <LoadingView title="추천 장소를 찾고 있어요"/>
            </Portal>
        }
        </>
    )
}