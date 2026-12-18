import { useState, useRef } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';

import { SvgArrowRight } from '@/shared/icon/svg.arrow.right';
import { SvgArrowLeft } from '@/shared/icon/svg.arrow.left';

import { useVotingCandidatesHook } from '@/entities/voting/hooks/useVotingCandidatesHook';
import { CompleteVotingWatingItem } from './components/CompleteVotingWatingItem';

export const CarouselVotingCompleteWating = () => {

    const [ swiperIdx, SetSwiperIdx ] = useState(0);

    const swiperRef = useRef<SwiperInstance | null>(null);

    const { candidates } = useVotingCandidatesHook();

    return (
        <>
            <Swiper
                wrapperTag='ol'
                slidesPerView="auto"
                spaceBetween={20}
                centeredSlides={true}
                onSwiper={swiper => swiperRef.current = swiper}
                onSlideChange={swiper => SetSwiperIdx(swiper.activeIndex)}
            >
                {
                    candidates.map(el => {
                        return (
                            <SwiperSlide key={`투표결과-${el.name}-${el.address}`} tag="li" className="flex! flex-col items-center w-[254px]!">
                                <CompleteVotingWatingItem item={el} />
                            </SwiperSlide>        
                        )
                    })
                }
            </Swiper>
            <div className='inline-flex items-center gap-[24px] mt-[28px] text-gray700 text-body [&_svg]:fill-gray700 z-3 [&>button]:disabled:[&_svg]:fill-bg-disabled [&>button]:disabled:pointer-events-none'>
                <button data-ga-button="이전 장소" onClick={() => swiperRef?.current?.slidePrev()} disabled={swiperIdx === 0}><SvgArrowLeft/></button>
                <span>{swiperIdx+1} / {candidates.length}</span>
                <button data-ga-button="다음 장소" onClick={() => swiperRef?.current?.slideNext()} disabled={swiperIdx === candidates.length-1}><SvgArrowRight/></button>
            </div>
        </>
    )
}