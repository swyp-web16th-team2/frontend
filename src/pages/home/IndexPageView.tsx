import brandImg from "@/assets/character-fire.png"

import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { FooterIndexPage } from "../../widgets/home/Footer.IndexPage"

const IndexPageView = () => {

    return (
        <BackgroundWrapper className="bg-bg-canvas">
            <Inner className="bg-[#fff]">
                <>
                    <main className="flex flex-col justify-center items-center h-[calc(100dvh-117px)]">
                        <img className="w-[160px] h-[120px]" src={brandImg} alt="브랜드 아이콘" />
                        <h1 className="mt-[32px] text-center text-title-b">
                            안녕하세요, 모잇이에요!
                        </h1>
                        <p className="mt-[8px] text-text-secondary text-body">
                            멤버들의 취향을 모아 만남을 이어주는 <br/>
                            서울시 혼잡도 기반 약속 장소 큐레이션
                        </p>
                    </main>
                    <FooterIndexPage/>
                </>
            </Inner>
        </BackgroundWrapper>
    )
}

export default IndexPageView
