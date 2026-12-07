import { useState, useRef } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';

import { SvgArrowRight } from '@/shared/icon/svg.arrow.right';
import { SvgArrowLeft } from '@/shared/icon/svg.arrow.left';

import { useRecommandPlaceCollectionHook } from '@/entities/space/hooks/useRecommandPlaceCollectionHook';
import { RecommandPlaceVotingItem } from './components/RecommandPlaceVotingItem';

export const CarouselVotingProgress = () => {

    const [ swiperIdx, SetSwiperIdx ] = useState(0);

    const swiperRef = useRef<SwiperInstance | null>(null);

    const { recommandPlaceCollections } = useRecommandPlaceCollectionHook();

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
                    [
                        ...recommandPlaceCollections,
                        {
                            place : "광화문",
                            address : "종로구 법정동",
                            subwayLine : 3,
                            comment : "멤버들의 출발 위치를 고려해 공평한 중간 위치를 추천할게요!",
                            placeX : "126.97685309595215",
                            placeY : "37.57596445980707",
                            notice : "공평한 중간 위치",
                            noticeType : "center-pick"
                        },
                        {
                            place : "광화문2",
                            address : "종로구 법정동22",
                            subwayLine : 3,
                            comment : "멤버들의 출발 위치를 고려해 공평한 중간 위치를 추천할게요!",
                            placeX : "126.97685309595215",
                            placeY : "37.57596445980707",
                            notice : "공평한 중간 위치",
                            noticeType : "center-pick"
                        },
                        {
                            place : "광화문3",
                            address : "종로구 법정동33",
                            subwayLine : 3,
                            comment : "멤버들의 출발 위치를 고려해 공평한 중간 위치를 추천할게요!",
                            placeX : "126.97685309595215",
                            placeY : "37.57596445980707",
                            notice : "공평한 중간 위치",
                            noticeType : "center-pick"
                        }
                    ].map((el, i) => (
                        <SwiperSlide tag="li" className="flex! flex-col items-center w-[254px]!">
                            <RecommandPlaceVotingItem idx={i} key={`투표하기-${el.place}-${el.address}-${i}`} item={el as RECOMMAND_PLACE_ITEM} />                            
                        </SwiperSlide>
                    ))
                }
            </Swiper>
            <div className='inline-flex items-center gap-[24px] mt-[28px] text-gray700 text-body [&_svg]:fill-gray700 z-3 [&>button]:disabled:[&_svg]:fill-bg-disabled [&>button]:disabled:pointer-events-none'>
                <button onClick={() => swiperRef?.current?.slidePrev()} disabled={swiperIdx === 0}><SvgArrowLeft/></button>
                <span>{swiperIdx+1} / {5}</span>
                <button onClick={() => swiperRef?.current?.slideNext()} disabled={swiperIdx === 5-1}><SvgArrowRight/></button>
            </div>
        </>
    )
}