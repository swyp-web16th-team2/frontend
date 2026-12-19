import { HTTPError } from "ky";
import { useState } from "react";
import { useParams } from "react-router-dom";

import { Button } from "@/shared/ui/Button";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { Alert } from "@/shared/ui/Alert";

import { useVotingCandidatesHook } from "@/entities/voting/hooks/useVotingCandidatesHook";
import { VotingLoadingView } from "@/entities/voting/ui/VotingLoadingView";
import { API_POST_VOTING_CLOSE } from "@/entities/voting/api/api.post.voting.close";


export const ButtonSubmitVotingClose = ({ onClosed }: { onClosed: () => void }) => {

    const { roomId, meetingId } = useParams();

    const [ isPopup, SetIsPopup ] = useState(false);

    const [ isLoadingView, SetIsLoadingView ] = useState(false);

    const { canCloseVoting, applyVotingClose } = useVotingCandidatesHook();


    async function OnClickSubmitCallback() {
        if (!roomId || !meetingId || !canCloseVoting || isLoadingView) return;
        try {
            SetIsPopup(false);
            SetIsLoadingView(true);

            const closed = await API_POST_VOTING_CLOSE(roomId, meetingId);
            await applyVotingClose(closed);
            onClosed();
        }
        catch(err) {
            SetIsLoadingView(false);
            if(err instanceof HTTPError) {
                alert(`${err.data.code}\n\n${err.data.message}`);
            }
        }
    }

    return (
        <>
            <Button data-ga-button="투표 종료하기" onClick={() => SetIsPopup(true)} disabled={!canCloseVoting || isLoadingView} className="w-full text-text-on-brand bg-brand600">투표 종료하기</Button>

            {
                isPopup && 
                <BackgroundLayer>
                    <Alert
                        title="지금 투표를 종료할까요?"
                        contents={`지금까지 완료한 투표를 기준으로 결과를 정해요.\n종료 후에는 투표에 참여할 수 없어요.`}
                        cancelBtnText="더 기다리기"
                        submitBtnText="지금 종료하기"
                        cancenCallback={() => SetIsPopup(false)}
                        submitCallback={OnClickSubmitCallback}
                    />
                </BackgroundLayer>
            }

            { isLoadingView && <VotingLoadingView/> } 
            
        </>
    )
}