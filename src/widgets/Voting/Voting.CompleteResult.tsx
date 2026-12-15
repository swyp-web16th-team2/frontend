
import { CarouselVotingCompleteResult } from "@/features/place-voting/VotingCompleteResult";

import { ButtonSubmitVotingConfirm } from "@/features/place-voting/Button.SubmitVotingConfirm";

export const VotingCompleteResult = () => {

    return (
        <>
            <section className="min-h-[calc(100dvh-128px)] pt-[20px] text-center">
                <h2 className="text-title-b">
                    전체 투표 종료 <br/>
                    투표 결과를 확인해 보세요!
                </h2>
                <p className="my-[12px_32px] text-text-secondary text-body">돼지꿀꿀모여라 최종 장소를 확정해 주세요</p>
                <CarouselVotingCompleteResult/>
            </section>
            <div className="relative h-[76px] pt-[12px]">
                <ButtonSubmitVotingConfirm/>
            </div>
        </>
    )
}