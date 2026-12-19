import { useState } from "react"
import { BtnSetNickNameLayer } from "@/features/profile/Button.SetNicknameLayer";

import { InputNickname } from "@/features/profile/Input.nickname"
import { InputPassword } from "@/features/profile/Input.password"
import { InputProfileImgBox } from "@/features/profile/Input.porifleImgBox"

import { lazyWithSpinner } from "@/shared/ui/lazyWithSpinner"

const LayerInputNickname = lazyWithSpinner(() => import("@/entities/nicknames/ui/Layer.input.nickname").then(module => module.LayerInputNickname))

export const ChapterMyProfile = ({ spaceName } : { spaceName? : string }) => {

    const [isNicknameOpen, setNicknameOpen] = useState(false)
    const openNickname = () => setNicknameOpen(true)

    return (
        <>
            <section className="relative flex flex-col h-full">
                <h2 className="mb-[40px] text-title-b">
                    {
                        spaceName && <span className="block mb-[4px] text-text-secondary text-body">{spaceName}</span>
                    }
                    잠깐! 멤버들과 함께 소통할 <br/>
                    나만의 프로필을 만들어 주세요
                </h2>
                <div className="mb-[56px]">
                    <article className="text-center">
                        <h2 className="sr-only">프로필 이미지 등록 박스</h2>
                        <InputProfileImgBox/>
                    </article>
                    <ul className="[&>li]:mt-[32px] [&_label]:inline-block [&_label]:mb-[12px] [&_input]:w-full">
                        <li><InputNickname onOpen={openNickname}/></li>
                        <li><InputPassword/></li>
                    </ul>
                </div>      
                <div className="mt-auto">
                    <BtnSetNickNameLayer onClick={openNickname}/>
                </div>
            </section>
            {isNicknameOpen && <LayerInputNickname hideCallback={() => setNicknameOpen(false)}/>}
        </>
    )
}