import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { CarouselVotingProgress } from "@/features/Carousel/VotingProgress";
import { ButtonSubmitVoting } from "@/features/Button/submit/Button.SubmitVoting";
import { useVotingProgressStore } from "@/entities/space/store/useVotingProgressStore";
import { useTimerHook } from "@/shared/hooks/useTimerHook";

const VotingDeadline = ({ date }: { date: string }) => {
    const { hours, minutes } = useTimerHook(date, "hh-mm");

    return (
        <p className="text-text-secondary text-body">
            투표 마감까지 {hours}시간 {minutes}분 
        </p>
    );
};

export const VotingProgress = () => {

    const currentVotingLength = useVotingProgressStore(state => state.currentVoting.size);

    const { spaceInquery } = useSpaceInqueryHook();
    const votingEndsAt = spaceInquery?.meeting.votingEndsAt;

    return (
        <>
            <section className="min-h-[calc(100dvh-124px)] pt-[20px] text-center">
                <h2 className="text-title-b">
                    이제 취향에 딱 맞는 <br/>
                    약속 장소에 투표해 주세요!
                </h2>
                <div className="h-[24px] my-[12px_32px] ">
                    { votingEndsAt && <VotingDeadline date={votingEndsAt} /> }
                </div>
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
