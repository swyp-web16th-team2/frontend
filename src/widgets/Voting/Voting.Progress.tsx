import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { CarouselVotingProgress } from "@/features/place-voting/VotingProgress";
import { useVotingProgressStore } from "@/features/place-voting/useVotingProgressStore";
import { ProgressTimer } from "@/entities/space/ui/ProgressTimer";
import { useVotingCandidatesHook } from "@/entities/voting/hooks/useVotingCandidatesHook";

import { lazyInline } from "@/shared/ui/lazyWithSpinner";

const ButtonSubmitVoting = lazyInline(() => import("@/features/place-voting/Button.SubmitVoting").then(module => module.ButtonSubmitVoting));

export const VotingProgress = () => {

    const currentVotingLength = useVotingProgressStore(state => state.currentVoting.size);

    const { spaceInquery } = useSpaceInqueryHook();

    const { candidates, votingEndsAt: candidateDeadline } = useVotingCandidatesHook();

    const max = (() => {
        /** 9개 이상 일시 최대 3개 */
        if(candidates.length >= 9) return 3

        /** 5개 이상 8개 이하 일시 최대 2개 */
        if(candidates.length >= 5 && candidates.length <= 8) return 2

        /** 4개 이하 일시 최대 1개 */
        if(candidates.length <= 4) return 1
        
    })()

    const votingEndsAt = candidateDeadline ?? spaceInquery?.meeting.votingEndsAt;

    return (
        <>
            <section className="min-h-[calc(100dvh-124px)] pt-[20px] text-center">
                <h2 className="text-title-b">
                    이제 취향에 딱 맞는 <br/>
                    약속 장소에 투표해 주세요!
                </h2>
                <div className="h-[24px] my-[12px_32px] ">
                    { votingEndsAt && <ProgressTimer date={votingEndsAt} /> }
                </div>
                <CarouselVotingProgress/>
            </section>
            <div className="relative h-[76px] pt-[12px]">
                {
                    currentVotingLength === 0 ?
                    <p className="text-text-secondary text-center text-body">최대 {max}개까지 투표할 수 있어요!</p> :
                    <ButtonSubmitVoting/>
                }
            </div>
        </>
    )
}
