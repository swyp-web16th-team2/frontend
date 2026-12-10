import { useState, useRef } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';

import { SvgArrowRight } from '@/shared/icon/svg.arrow.right';
import { SvgArrowLeft } from '@/shared/icon/svg.arrow.left';

import { RecommandPlaceVotingItem } from './components/RecommandPlaceVotingItem';
import { useSpaceCandidatesHook } from '@/entities/space/hooks/useSpaceCandidatesHook';

export const CarouselVotingProgress = () => {

    const [ swiperIdx, SetSwiperIdx ] = useState(0);

    const swiperRef = useRef<SwiperInstance | null>(null);

     const { candidates } = useSpaceCandidatesHook();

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
                    candidates.map((el, i) => (
                        <SwiperSlide tag="li" className="flex! flex-col items-center w-[254px]!">
                            <RecommandPlaceVotingItem idx={i} key={`투표하기-${el.name}-${el.address}-${i}`} item={el as ITEM.CANDIDATES} />                            
                        </SwiperSlide>
                    ))
                }
            </Swiper>
            <div className='inline-flex items-center gap-[24px] mt-[28px] text-gray700 text-body [&_svg]:fill-gray700 z-3 [&>button]:disabled:[&_svg]:fill-bg-disabled [&>button]:disabled:pointer-events-none'>
                <button onClick={() => swiperRef?.current?.slidePrev()} disabled={swiperIdx === 0}><SvgArrowLeft/></button>
                <span>{swiperIdx+1} / {candidates.length}</span>
                <button onClick={() => swiperRef?.current?.slideNext()} disabled={swiperIdx === candidates.length-1}><SvgArrowRight/></button>
            </div>
        </>
    )
}