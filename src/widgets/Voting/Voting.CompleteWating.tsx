import { HeaderMeetingShare } from "@/widgets/Room/Header.MeetingShare";
import { useEffect } from "react";

import { CarouselVotingCompleteWating } from "@/features/place-voting/VotingCompleteWating";
import { NotifyText } from "@/entities/voting/ui/NotifyText";

import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";

import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { useVotingCandidatesHook } from "@/entities/voting/hooks/useVotingCandidatesHook";
import { ProgressTimer } from "@/entities/space/ui/ProgressTimer";
import { useVotingCompleteSocketHook } from "@/entities/voting/hooks/useVotingCompleteSocketHook";

import { lazyInline } from "@/shared/ui/lazyWithSpinner";

const ButtonSubmitVotingClose = lazyInline(() => import("@/features/place-voting/Button.SubmitVotingClose").then(module => module.ButtonSubmitVotingClose));

export const VotingCompleteWating = () => {

    const { me } = useMyProfileHook();

    const { spaceInquery } = useSpaceInqueryHook();

    const { Connect, Disconnect } = useVotingCompleteSocketHook();

    useEffect(() => {
        Connect();

        return () => { Disconnect() }
    },[])

    const { votingEndsAt: candidateDeadline, allMembersVoted } = useVotingCandidatesHook();
    const votingEndsAt = candidateDeadline ?? spaceInquery?.meeting.votingEndsAt;
    const waitingForHost = me?.profile.isHost === false && allMembersVoted;

    return (
        <>
            <HeaderMeetingShare className="bg-brand50" showShare={!waitingForHost}/>
            <section className="min-h-[calc(100dvh-124px)] pt-[20px] text-center">
                <h2 className="text-title-b" aria-live="polite">
                    {spaceInquery?.spaceName} 멤버들이 <br/>
                    {waitingForHost ? "모두 투표를 완료했어요!" : "투표를 진행하고 있어요"}
                </h2>
                <div className="my-[12px_32px]">
                    { votingEndsAt && <ProgressTimer date={votingEndsAt} label={waitingForHost ? "투표 종료까지" : undefined} /> }
                </div>
                <CarouselVotingCompleteWating/>
            </section>
            <div className="h-[76px] pt-[12px]">
                {
                    me?.profile.isHost ? 
                    <div className="relative h-full">
                        <NotifyText/>
                        <ButtonSubmitVotingClose/>
                    </div>
                    :
                    <p className="text-text-secondary text-center text-body" aria-live="polite">
                        {waitingForHost ? "리더가 장소를 확정하면 결과를 확인할 수 있어요!" : "다른 멤버들의 투표를 기다리고 있어요!"}
                    </p>
                }
            </div>
        </>
    )
}