
import { useVotingCandidatesHook } from "@/entities/voting/hooks/useVotingCandidatesHook";
import { Button } from "@/shared/ui/Button";
import { CarouselVotingCompleteResult } from "@/features/place-voting/VotingCompleteResult";

import { ButtonSubmitVotingConfirm } from "@/features/place-voting/Button.SubmitVotingConfirm";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";

export const VotingCompleteResult = () => {

    const { spaceInquery } = useSpaceInqueryHook();

    const { winningCandidates, isFetching, RefetchCandidates } = useVotingCandidatesHook();
    if (!winningCandidates.length) {
        return (
            <section role="status" className="py-[32px] text-center">
                {isFetching ? "투표 결과를 불러오고 있어요." : <>
                    <p>투표 결과를 불러오지 못했어요.</p>
                    <Button type="button" onClick={() => RefetchCandidates()}>다시 불러오기</Button>
                </>}
            </section>
        );
    }

    return (
        <>
            <section className="min-h-[calc(100dvh-128px)] pt-[20px] text-center">
                <h2 className="text-title-b">
                    전체 투표 종료 <br/>
                    투표 결과를 확인해 보세요!
                </h2>
                <p className="my-[12px_32px] text-text-secondary text-body">{spaceInquery?.meeting.name} 최종 장소를 확정해 주세요</p>
                <CarouselVotingCompleteResult/>
            </section>
            <div className="relative h-[76px] pt-[12px]">
                <ButtonSubmitVotingConfirm/>
            </div>
        </>
    )
}