import { useEffect } from "react";

import { CarouselVotingCompleteWating } from "@/features/place-voting/VotingCompleteWating";
import { NotifyText } from "@/entities/voting/ui/NotifyText";

import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";

import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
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

    const votingEndsAt = spaceInquery?.meeting.votingEndsAt;

    return (
        <>
            <section className="min-h-[calc(100dvh-124px)] pt-[20px] text-center">
                <h2 className="text-title-b">
                    {spaceInquery?.spaceName} 멤버들이 <br/>
                    투표를 진행하고 있어요
                </h2>
                <div className="my-[12px_32px]">
                    { votingEndsAt && <ProgressTimer date={votingEndsAt} /> }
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
                    <p className="text-text-secondary text-center text-body">다른 멤버들의 투표를 기다리고 있어요!</p>
                }
            </div>
        </>
    )
}