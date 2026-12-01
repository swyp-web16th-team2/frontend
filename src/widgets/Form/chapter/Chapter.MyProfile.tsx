import { useNicknameLayerStore } from "@/entities/space/store/useNicknameLayerStore";

import { BtnSetNickNameLayer } from "@/features/Button/Button.SetNicknameLayer";
import { BtnSubmitMyProfile } from "@/features/Button/Button.SubmitMyProfile";

import { InputNickname } from "@/features/Input/Input.nickname"
import { InputNicknameLayer } from "@/features/Input/Input.nickname.layer";
import { InputPassword } from "@/features/Input/Input.password"
import { InputProfileImgBox } from "@/features/Input/Input.porifleImgBox"


export const ChapterMyProfile = ({ isEdit = true } : FORM_CHAPTER_IS_EDIT) => {

    const isLayer = useNicknameLayerStore(state => state.isLayer);

    return (
        <>
            <section>
                <h2 className="mb-[40px] text-title-b">
                    잠깐! 멤버들과 함께 소통할 <br/>
                    나만의 프로필을 만들어 주세요
                </h2>
                <div>
                    <article className="text-center">
                        <h2 className="sr-only">프로필 이미지 등록 박스</h2>
                        <InputProfileImgBox isEdit={isEdit}/>
                    </article>
                    <ul className="[&>li]:mt-[32px] [&_label]:inline-block [&_label]:mb-[12px] [&_input]:w-full">
                        <li><InputNickname/></li>
                        <li><InputPassword/></li>
                    </ul>
                </div>      
                <div className="flex flex-col gap-[16px] mt-[101px] pt-[12px]">
                    <BtnSetNickNameLayer/>
                    <BtnSubmitMyProfile/>
                </div>
            </section>

            { isLayer && <InputNicknameLayer/> }
        </>
    )
}