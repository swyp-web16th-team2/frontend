import { useState, useRef } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';

import { SvgArrowRight } from '@/shared/icon/svg.arrow.right';
import { SvgArrowLeft } from '@/shared/icon/svg.arrow.left';
import { Badge } from "@/shared/ui/Badge";

import { SvgFire } from '@/shared/icon/svg.fire';

export const CarouselVotingCompleteWating = () => {

    const [ swiperIdx, SetSwiperIdx ] = useState(0);

    const swiperRef = useRef<SwiperInstance | null>(null);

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
                <SwiperSlide tag="li" className="flex! flex-col items-center w-[254px]!">
                    <>
                        <div className='h-[40px] mb-[18px]'>
                            <p className="relative inline-flex items-center gap-[4px] p-[8px_16px] text-brand600 text-body bg-bg-surface rounded-[12px] after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block  after:border-bg-surface after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent
                            ">
                                <SvgFire/> 유력 후보
                            </p>
                        </div>
                        <div className="flex w-full flex-1 flex-col px-[12px] pt-[32px] bg-bg-surface rounded-[16px]">
                            <dl className="mb-[24px] [&>dd]:text-gray600 [&>dd]:text-body">
                                <dt className="text-title-m">서울숲</dt>
                                <dd className="mt-[4px]">성동구 성수동</dd>
                                <dd className="my-[24px]">
                                    <Badge contents={2} className={`inline-block bg-[#3CB44A]`} />
                                </dd>
                                <dd className="break-keep">
                                    우리 멤버 2명이 함께 <br/>
                                    제안한 장소 믿고 가볼까요?
                                </dd>
                            </dl>
                            <div className="w-full h-[64px] leading-[64px] mt-auto text-brand600 text-body border-dotted border-t border-t-[2px] border-t-border-default">
                                투표한 멤버 2명
                            </div>
                        </div>
                    </>
                </SwiperSlide>
                <SwiperSlide tag="li" className="flex! flex-col items-center w-[254px]!">
                    <>
                        <div className='h-[40px] mb-[18px]'></div>
                        <div className="flex w-full flex-1 flex-col px-[12px] pt-[32px] bg-bg-surface rounded-[16px]">
                            <dl className="mb-[24px] [&>dd]:text-gray600 [&>dd]:text-body">
                                <dt className="text-title-m">서울숲</dt>
                                <dd className="mt-[4px]">성동구 성수동</dd>
                                <dd className="my-[24px]">
                                    <Badge contents={2} className={`inline-block bg-[#3CB44A]`} />
                                </dd>
                                <dd className="break-keep">
                                    우리 멤버 2명이 함께 <br/>
                                    제안한 장소 믿고 가볼까요?
                                </dd>
                            </dl>
                            <div className="w-full h-[64px] leading-[64px] mt-auto text-brand600 text-body border-dotted border-t border-t-[2px] border-t-border-default">
                                투표한 멤버 1명
                            </div>
                        </div>
                    </>
                </SwiperSlide>
            </Swiper>
            <div className='inline-flex items-center gap-[24px] mt-[28px] text-gray700 text-body [&_svg]:fill-gray700 z-3 [&>button]:disabled:[&_svg]:fill-bg-disabled [&>button]:disabled:pointer-events-none'>
                <button onClick={() => swiperRef?.current?.slidePrev()} disabled={swiperIdx === 0}><SvgArrowLeft/></button>
                <span>{swiperIdx+1} / {2}</span>
                <button onClick={() => swiperRef?.current?.slideNext()} disabled={swiperIdx === 1}><SvgArrowRight/></button>
            </div>
        </>
    )
}