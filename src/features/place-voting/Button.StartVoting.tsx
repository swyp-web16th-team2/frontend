import { showSubmitError } from "@/shared/util/submitError"
import { useEffect, useEffectEvent, useRef, useState } from "react";

import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { Button } from "@/shared/ui/Button";
import { Alert } from "@/shared/ui/Alert";
import { LoadingView } from "@/shared/ui/LoadingView";
import { Portal } from "@/shared/ui/Portal";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { API_POST_VOTING_START } from "@/entities/voting/api/api.post.voting.start";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";
import { useVotingTasteCollectionHook } from "@/entities/taste/hooks/useVotingTasteCollectionHook";

import character from "@/assets/character-right.png"

export const BtnStartVoting = ({ autoStart }: { autoStart: boolean }) => {
    const starting = useRef(false);
    const attemptedAutoStart = useRef(false);

    const [ isSubmit, SetIsSubmit ] = useState(false);

    const [ isLoading, SetIsLoading ] = useState(false);

    const { RefetchSpaceImnquery, spaceInquery } = useSpaceInqueryHook();

    const { canStartVoting } = useVotingTasteCollectionHook();

    const { navigation } = useNavigateHook();

    async function OnClickSubmitCallback() {
        if (starting.current || !spaceInquery) return;
        starting.current = true;
        SetIsSubmit(false);
        SetIsLoading(true);

        const spaceId = spaceInquery.spaceId;
        const meetingId = spaceInquery.meeting.id;

        try {
            await API_POST_VOTING_START(spaceId, meetingId)

            await RefetchSpaceImnquery()

            navigation(`/space/voting/${spaceId}/entrance/${meetingId}`)
        }
        catch(err) {
            starting.current = false;
            SetIsLoading(false);
            showSubmitError(err)
        }
    }
    
    const startOnExpiry = useEffectEvent(OnClickSubmitCallback);

    useEffect(() => {
        if (!autoStart || attemptedAutoStart.current) return;
        attemptedAutoStart.current = true;
        void startOnExpiry();
    }, [autoStart]);

    return (
        <>

        <Button data-ga-button="투표 시작하기" disabled={!canStartVoting} onClick={() => SetIsSubmit(true)} className={`w-full h-[48px] text-white bg-brand600 rounded-full`}>투표 시작하기</Button>
        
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
                <LoadingView img={character} title="추천 장소를 찾고 있어요" contents={`취향에 딱 맞는 장소를 찾을 때 까지\n잠시만 기다려주세요!`}/>
            </Portal>
        }
        </>
    )
}