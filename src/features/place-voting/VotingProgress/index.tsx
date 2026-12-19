import { useState, useRef, useEffect } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';

import { SvgArrowRight } from '@/shared/icon/svg.arrow.right';
import { SvgArrowLeft } from '@/shared/icon/svg.arrow.left';

import { RecommandPlaceVotingItem } from './components/RecommandPlaceVotingItem';
import { useVotingCandidatesHook } from '@/entities/voting/hooks/useVotingCandidatesHook';
import { useVotingProgressStore } from '@/features/place-voting/useVotingProgressStore';
import { useShallow } from 'zustand/shallow';

export const CarouselVotingProgress = () => {

    const [ swiperIdx, SetSwiperIdx ] = useState(0);

    const swiperRef = useRef<SwiperInstance | null>(null);

    const { candidates } = useVotingCandidatesHook();

    const { SetVotingTotal, UnInit } = useVotingProgressStore(useShallow(state => ({
        UnInit : state.UnInit,
        SetVotingTotal : state.SetVotingTotal
    })));

    // 득표 수만 갱신되면 작성 중인 선택은 유지한다.
    const candidateIds = JSON.stringify(candidates.map(candidate => candidate.id));
    useEffect(() => {
       SetVotingTotal(candidates.length);

       return () => { UnInit() }
    },[candidateIds, candidates.length, SetVotingTotal, UnInit])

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
                        <SwiperSlide key={el.id} tag="li" className="flex! flex-col items-center w-[254px]!">
                            <RecommandPlaceVotingItem idx={i} key={`투표하기-${el.name}-${el.address}-${i}`} item={el as ITEM.CANDIDATES} />                            
                        </SwiperSlide>
                    ))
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