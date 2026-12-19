import { useVotingCompleteSocketHook } from "@/entities/voting/hooks/useVotingCompleteSocketHook"
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { CarouselVotingProgress } from "@/features/place-voting/VotingProgress";
import { useVotingProgressStore, votingLimit } from "@/features/place-voting/useVotingProgressStore";
import { ProgressTimer } from "@/entities/space/ui/ProgressTimer";
import { useVotingCandidatesHook } from "@/entities/voting/hooks/useVotingCandidatesHook";

import { lazyInline } from "@/shared/ui/lazyWithSpinner";

const ButtonSubmitVoting = lazyInline(() => import("@/features/place-voting/Button.SubmitVoting").then(module => module.ButtonSubmitVoting));

export const VotingProgress = () => {
    useVotingCompleteSocketHook(true)

    const currentVotingLength = useVotingProgressStore(state => state.currentVoting.size);

    const { spaceInquery } = useSpaceInqueryHook();

    const { candidates, isLoading, votingEndsAt: candidateDeadline } = useVotingCandidatesHook();

    if (!candidates.length) {
        return (
            <p role="status" className="py-[32px] text-center text-body">
                {isLoading ? "투표 후보를 불러오고 있어요." : "투표 후보가 없어요. 초대 링크에서 참여 상태를 확인해 주세요."}
            </p>
        )
    }

    const max = votingLimit(candidates.length);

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
