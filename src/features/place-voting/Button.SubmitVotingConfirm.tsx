import { HTTPError } from "ky";
import { useState } from "react"
import { useParams } from "react-router-dom";

import { Button } from "@/shared/ui/Button"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { Alert } from "@/shared/ui/Alert";
import { API_POST_VOTING_CONFIRM } from "@/entities/voting/api/api.post.voting.confirm";

import { useVotingCandidatesHook } from "@/entities/voting/hooks/useVotingCandidatesHook";
import { useConfirmVotingStore } from "@/entities/voting/store/useConfirmVotingStore";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";

export const ButtonSubmitVotingConfirm = () => {

    const [pending, setPending] = useState(false);
    const [ isPopup, SetIsPopup ] = useState(false);

    const { roomId, meetingId } = useParams();

    const { navigation } = useNavigateHook();

    const { winningCandidates } = useVotingCandidatesHook();

    const targetIdx = useConfirmVotingStore(state => state.targetIdx);

    async function OnClickSubmitCallback() {
        const target = winningCandidates[targetIdx];
        if (!roomId || !meetingId || !target || pending) return;
        setPending(true);
        try {
            SetIsPopup(false);

            await API_POST_VOTING_CONFIRM(roomId, meetingId, target.id);

            navigation(`/space/room/${roomId}/${meetingId}`)

        }
        catch(err) {
            setPending(false);
            if(err instanceof HTTPError) {
                alert(`${err.data.code}\n\n${err.data.message}`);
            }
        }
    }

    return (
        <>
            <Button data-ga-button="약속 장소 확정하기" disabled={pending || !winningCandidates[targetIdx]} onClick={() => SetIsPopup(true)} className="w-full text-text-on-brand bg-brand600">이 장소로 확정할게요!</Button>

            {
                isPopup && 
                <BackgroundLayer>
                    <Alert
                        title="약속 장소를 확정할까요?"
                        contents={`확정된 장소는 모든 멤버들에게 표시돼요.\n확정 이후에는 장소를 변경할 수 없어요.`}
                        cancelBtnText="취소"
                        submitBtnText="장소 확정하기"
                        cancenCallback={() => SetIsPopup(false)}
                        submitCallback={OnClickSubmitCallback}
                    />
                </BackgroundLayer>
            }
        </>
    )
}