import { useLayoutEffect } from "react";

import { CarouselVotingProgress } from "@/features/Carousel/VotingProgress";
import { ButtonSubmitVoting } from "@/features/Button/Button.SubmitVoting";
import { useVotingProgressStore } from "@/entities/space/store/useVotingProgressStore";

export const VotingProgress = () => {

    const currentVotingLength = useVotingProgressStore(state => state.currentVoting.size);

    useLayoutEffect(() => {
        const brand50 = getComputedStyle(document.documentElement).getPropertyValue('--color-brand50').trim();

        document.body.style.backgroundColor = brand50;

        return () => {
            document.body.style.backgroundColor = "";
        }
    },[]);

    return (
        <>
            <section className="min-h-[calc(100dvh-124px)] pt-[20px] text-center">
                <h2 className="text-title-b">
                    이제 취향에 딱 맞는 <br/>
                    약속 장소에 투표해 주세요!
                </h2>
                <p className="my-[12px_32px] text-text-secondary text-body">
                    투표 마감까지 12시간 30분
                </p>

                <CarouselVotingProgress/>
            </section>
            <div className="relative h-[76px] pt-[12px]">
                {
                    currentVotingLength === 0 ?
                    <p className="text-text-secondary text-center text-body">최대 2개까지 투표할 수 있어요!</p> :
                    <ButtonSubmitVoting/>
                }
            </div>
        </>
    )
}