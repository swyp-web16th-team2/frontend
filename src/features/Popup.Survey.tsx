import { useLayoutEffect, useState } from "react"

import { SvgMoitLogo } from "@/shared/icon/svg.moit.logo"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer"
import { Portal } from "@/shared/ui/Portal"

import { Button } from "@/shared/ui/Button"
import { SvgClose } from "@/shared/icon/svg.close"

import img from "@/assets/character-message.png"
import { useStorageHook } from "@/shared/hooks/useStorageHook"
import { Link } from "react-router-dom"
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook"

export const PopupSurvey = () => {

    const { spaceInquery } = useSpaceInqueryHook();

    const [ isSurver, SetIsSurvey ] = useState(true);

    const { GetLocalStorage, SetLocalStorage, DeleteLocalStorage } = useStorageHook(`moit-today-not-open-${spaceInquery?.spaceId}-${spaceInquery?.meeting.id}`);

    const period = new Date(new Date().setHours(24, 0, 0, 0)).toISOString();
    // const period = new Date(Date.now() + 5000).toISOString();

    function OnClickTodayNotOpenCallback() {
        SetLocalStorage(period);
        SetIsSurvey(false);
    }

    useLayoutEffect(() => {
        const time = GetLocalStorage();

        if(!time) return

        if(time <= new Date().toISOString()) {
            DeleteLocalStorage();
        }
        else {
            SetIsSurvey(false);
        }

    },[spaceInquery])

    return (
        <>
        {
            isSurver && 
            <Portal>
                <BackgroundLayer>
                    <section className="relative w-[300px] py-[40px_20px] px-[20px] text-center bg-[linear-gradient(150deg,#DCEBFF_0%,#F1F6FF_100%)] rounded-[20px]">
                        <button data-ga-button="설문 닫기" onClick={() => SetIsSurvey(false)} className="absolute top-[14px] right-[14px] flex justify-center items-center size-[40px]">
                            <SvgClose className="fill-text-secondary"/>
                        </button>
                        <SvgMoitLogo className="inline-block mb-[20px]"/>
                        <h2 className="[&>span]:block">
                            <span className="text-sub-title">좋은 점도, 아쉬운 점도</span>
                            <span className="text-title-b">솔직히 모잇 어떤가요?</span>
                        </h2>
                        <img className="inline-block w-[140px] h-[120px] my-[40px]" src={img} alt="의견 작성 이미지" />
                        {/* <p className="text-gray600 text-body">소중한 의견으로 모잇이 더 좋아져요!</p> */}
                        <Button data-ga-button="오늘 하루 보지 않기" onClick={OnClickTodayNotOpenCallback} className="w-full rounded-none">오늘 하루 보지 않기</Button>
                        <Button as={Link} target="_blank" to={`https://share.formgrid.com/mOR55aEarnM2qjU0`} data-ga-button="의견 작성하기" className="w-full h-[53px] mt-[8px] text-text-brand text-body bg-bg-surface rounded-[16px]">의견 작성하기</Button>
                    </section>
                </BackgroundLayer>
            </Portal>
        }
        </>
    )
}