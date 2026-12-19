import { useState } from "react";

import { HTTPError } from "ky"


import { SvgInfo } from "@/shared/icon/svg.info"
import { Button } from "@/shared/ui/Button"

import { useVotingProgressStore, votingLimit } from "@/features/place-voting/useVotingProgressStore"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";

import { Alert } from "@/shared/ui/Alert";
import { useShallow } from "zustand/shallow";
import { API_PUT_VOTING_BALLOT } from "@/entities/voting/api/api.put.voting.ballot";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";
import { useVotingCandidatesHook } from "@/entities/voting/hooks/useVotingCandidatesHook";
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";

export const ButtonSubmitVoting = () => {

    const { navigation } = useNavigateHook();

    const { spaceInquery } = useSpaceInqueryHook();

    const { RefetchCandidates } = useVotingCandidatesHook();

    const [ isLoading, SetIsLoading ] = useState(false);

    const { currentVoting, votingTotal, currentVotingLength } = useVotingProgressStore(useShallow(state => ({
        currentVoting : state.currentVoting,
        votingTotal : state.votingTotal,
        currentVotingLength : state.currentVoting.size
    })));

    const remaining = votingLimit(votingTotal) - currentVotingLength;
    const [ isSubmit, SetIsSubmit ] = useState(false);

    async function OnClickSubmitCallback() {
        if (isLoading || !spaceInquery || !currentVotingLength || remaining < 0) return;
        try {

            SetIsLoading(true);

            const roomId = spaceInquery.spaceId;
            const meetingId = spaceInquery.meeting.id;
            const data = [...currentVoting.values()];

            await API_PUT_VOTING_BALLOT(roomId, meetingId, data);

            await RefetchCandidates();

            navigation(`/space/voting/${roomId}/progress/${meetingId}/complete`);

        }
        catch(err) {
            SetIsLoading(false);
            if(err instanceof HTTPError) {
                alert(`${err.data.code}\n\n${err.data.message}`);
            }
        }   
    }
    
    return (
        <>
        {
            remaining > 0 &&
            <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 min-w-[201px] inline-flex items-center gap-[5px] h-[40px] px-[16px] text-text-on-brand text-body bg-gray900 rounded-[12px] after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block  after:border-gray900 after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent">
                <SvgInfo/> {remaining}개 더 투표할 수 있어요!
            </div>
        }
            <Button data-ga-button="투표 제출하기" disabled={isLoading} onClick={() => SetIsSubmit(true)} className="w-full text-text-on-brand bg-brand600">이렇게 투표할게요</Button>
            {
                isSubmit && 
                <BackgroundLayer>
                    <Alert pending={isLoading}
                        title={remaining > 0 ? `${currentVotingLength}개만 투표할까요?` : "선택한 장소에 투표할까요?"}
                        contents={currentVotingLength === 1 ? "투표하기를 누르면 내가 선택한 1곳에\n투표가 진행돼요." : `투표하기를 누르면 내가 선택한 ${currentVotingLength}곳에 1표씩\n투표가 진행돼요.`}
                        cancelBtnText="다시 고르기"
                        submitBtnText={<>{isLoading ? <LoadingSpinner className="size-[20px]"/> : "투표하기"}</>}
                        cancenCallback={() => SetIsSubmit(false)}
                        submitCallback={OnClickSubmitCallback}
                    />
                </BackgroundLayer>
            }
        </>
    )
}