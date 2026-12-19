import { useVotingCompleteSocketHook } from "@/entities/voting/hooks/useVotingCompleteSocketHook"
import { Link, useParams } from 'react-router-dom';

import { Button } from "@/shared/ui/Button";

import { CarouselRecoomandPlaceAround } from '@/features/place-search/RecommandPlaceAround';

export const VotingEntrance = () => {
    useVotingCompleteSocketHook(true)

    const { roomId, meetingId } = useParams();

    return (
        <>
            <div className='relative z-1'>
                <section className="min-h-[calc(100dvh-124px)] pt-[20px] text-center">
                    <h2 className="text-title-b">
                        딱 맞는 장소를 찾았어요!
                    </h2>
                    <p className="my-[12px_32px] text-text-secondary text-body">
                        우리의 취향을 반영한 AI 추천 장소와<br/>
                        멤버가 제안한 장소 후보를 구경해 보세요!
                    </p>
                    <article>
                        <h2 className="sr-only">추천 장소 목록</h2>
                        <CarouselRecoomandPlaceAround/>
                    </article>
                </section>
                <div className="h-[76px] pt-[6px]">
                    <Button data-ga-button="투표 참여하기" as={Link} to={`/space/voting/${roomId}/progress/${meetingId}`} className="w-full text-text-on-brand bg-brand600">투표 참여하기</Button>
                </div>
            </div>

            <div id='recommad-replace-collection-detail' className='absolute top-0 left-0 w-full h-full'/>
        </>
    )
}
