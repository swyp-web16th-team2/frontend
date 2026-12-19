import { useState, useRef } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';

import { SvgArrowRight } from '@/shared/icon/svg.arrow.right';
import { SvgArrowLeft } from '@/shared/icon/svg.arrow.left';
import { useVotingCandidatesHook } from '@/entities/voting/hooks/useVotingCandidatesHook';
import { CardInfo } from '@/entities/voting/ui/Card.Info/Card.Info';
import { useConfirmVotingStore } from '@/entities/voting/store/useConfirmVotingStore';

export const CarouselVotingCompleteResult = () => {

    const [ swiperIdx, SetSwiperIdx ] = useState(0);

    const swiperRef = useRef<SwiperInstance | null>(null);

    const { winningCandidates } = useVotingCandidatesHook();

    const SetTargetIdx = useConfirmVotingStore(state => state.SetTargetIdx);

    return (
        <>
            <Swiper
                wrapperTag='ol'
                slidesPerView="auto"
                spaceBetween={20}
                centeredSlides={true}
                onSwiper={swiper => { swiperRef.current = swiper; SetTargetIdx(swiper.activeIndex) }}
                onSlideChange={swiper => {
                    SetTargetIdx(swiper.activeIndex);
                    SetSwiperIdx(swiper.activeIndex)
                }}
            >
                {
                    winningCandidates.map((item) => {
                        return (
                            <SwiperSlide key={item.id} tag="li" className="flex! flex-col items-center w-[254px]!">
                                <div className='h-[40px] mb-[18px]'>
                                    {
                                        item.voteStatus &&
                                        <p className="relative inline-flex items-center gap-[4px] p-[8px_16px] text-brand600 text-body bg-bg-surface rounded-[12px] after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block  after:border-bg-surface after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent
                                        ">
                                            {item.voteStatus}
                                        </p>
                                    }
                                </div>
                                <div className="flex w-full flex-1 flex-col w-[254px]">
                                    <CardInfo item={item as ITEM.CANDIDATES} />
                                    <div className="w-full h-[64px] leading-[64px] text-brand600 text-body bg-bg-surface rounded-[16px]">
                                        투표한 멤버 {item.voteCount}명
                                    </div>
                                </div>                                
                            </SwiperSlide>
                        )
                    })
                }
            </Swiper>
            {
                winningCandidates.length > 1 &&
                <div className='inline-flex items-center gap-[24px] mt-[28px] text-gray700 text-body [&_svg]:fill-gray700 z-3 [&>button]:disabled:[&_svg]:fill-bg-disabled [&>button]:disabled:pointer-events-none'>
                    <button data-ga-button="이전 장소" onClick={() => swiperRef?.current?.slidePrev()} disabled={swiperIdx === 0}><SvgArrowLeft/></button>
                    <span>{swiperIdx+1} / {2}</span>
                    <button data-ga-button="다음 장소" onClick={() => swiperRef?.current?.slideNext()} disabled={swiperIdx === 1}><SvgArrowRight/></button>
                </div>
            }
        </>
    )
}