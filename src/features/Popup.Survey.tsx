import { SvgMoitLogo } from "@/shared/icon/svg.moit.logo"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer"
import { Portal } from "@/shared/ui/Portal"

import img from "@/assets/character-message.png"
import { Button } from "@/shared/ui/Button"
import { SvgClose } from "@/shared/icon/svg.close"
import { useState } from "react"

export const PopupSurvey = () => {

    const [ isSurver, SetIsSurvey ] = useState(true);

    return (
        <>
        {
            isSurver && 
            <Portal>
                <BackgroundLayer>
                    <section className="relative w-[300px] py-[40px_20px] px-[20px] text-center bg-[linear-gradient(150deg,#DCE8FE_0%,#EEF6FF_100%)] rounded-[20px]">
                        <button onClick={() => SetIsSurvey(false)} className="absolute top-[14px] right-[14px] flex justify-center items-center size-[40px]">
                            <SvgClose className="fill-text-secondary"/>
                        </button>
                        <SvgMoitLogo className="inline-block mb-[20px]"/>
                        <h2 className="[&>span]:block">
                            <span className="text-sub-title">좋은 점도, 아쉬운 점도</span>
                            <span className="text-title-b">솔직히 모잇 어떤가요?</span>
                        </h2>
                        <img className="inline-block w-[140px] h-[120px] my-[40px]" src={img} alt="의견 작성 이미지" />
                        <p className="text-gray600 text-body">소중한 의견으로 모잇이 더 좋아져요!</p>
                        <Button className="w-full h-[56px] mt-[12px] text-text-brand text-body bg-bg-surface rounded-[16px]">의견 작성하기</Button>
                    </section>
                </BackgroundLayer>
            </Portal>
        }
        </>
    )
}