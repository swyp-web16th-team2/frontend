import { FormProvider, useForm } from "react-hook-form";

import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";
import { Button } from "@/shared/ui/Button";

import { InputPassword } from "@/features/profile/Input.password";

import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";

interface FORM_INVITATION_LOGIN {
    item : ITEM.SPACE_PROFILE,
    hideCallback : () => void
}

export const FormInvitationLogin = ({ item, hideCallback } : FORM_INVITATION_LOGIN) => {

    const method = useForm<{myPassword : string}>({
        defaultValues: {
            myPassword : ""
        }
    });

    const { spaceInquery } = useSpaceInqueryHook();

    return (
        <FormProvider {...method}>
            <form className="absolute top-0 left-0 w-full h-dvh bg-[#fff] overflow-hidden">
                <section className="relative top-0 left-0 starting:-translate-x-full w-full h-full text-center bg-[#fff] duration-200 ease-out transition-transform ">
                    <div className="h-[48px] text-left"><Button data-ga-button="로그인 닫기" onClick={hideCallback}><SvgArrowLeft/></Button></div>
                    <h2 className="text-title-b">
                        <span className="block mb-[8px] text-text-secondary text-body">{spaceInquery?.spaceName}</span>
                        비밀번호를 입력해 주세요
                    </h2>
                    <article className="mt-[40px]">
                        <div className="relative inline-flex justify-center items-center size-[80px] text-text-secondary text-[2rem] font-bold bg-gray50 border-border-default rounded-[16px] ">
                            {
                                item.photoUrl ? <img src={item.photoUrl} alt={`${item.nickname} 프로필 이미지`} /> : item.nickname[0]
                            }
                        </div>
                        <h2 className="mt-[20px] text-sub-title">{item.nickname}</h2>
                        <div className="w-full mt-[32px] text-left [&_label]:inline-block [&_label]:mb-[12px] [&_input]:w-full"><InputPassword/></div>
                    </article>
                </section>
            </form>
        </FormProvider>
    )
}