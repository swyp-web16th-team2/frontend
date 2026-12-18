import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";
import { FormProvider, useForm } from "react-hook-form";
import { InputPassword } from "@/features/profile/Input.password";
import { ButtonSubmitLogin } from "@/features/invitation/Button.SubmitLogin";
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error";
import { Button } from "@/shared/ui/Button";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";

interface LoginProps {
    item: ITEM.SPACE_PROFILE
    hideCallback: () => void
}

export const FormInvitationLogin = ({ item, hideCallback }: LoginProps) => {
    const { spaceInquery } = useSpaceInqueryHook();
    const method = useForm<{myPassword : string}>({
        defaultValues: {
            myPassword : ""
        }
    })

    return (
        <FormProvider {...method}>
            <form onSubmit={e => e.preventDefault()} className="absolute top-0 left-0 w-full h-dvh bg-[#fff] overflow-hidden">
                <section className="relative top-0 left-0 flex flex-col w-full h-full text-center bg-[#fff] ">
                    <div className="flex justify-between items-center h-[48px] text-left">
                        <Button data-ga-button="프로필 선택 뒤로가기" onClick={hideCallback}><SvgArrowLeft/></Button>
                        <ButtonReportError/>
                    </div>
                    <h2 className="text-title-b">
                        <span className="block mb-[8px] text-text-secondary text-body">{spaceInquery?.spaceName}</span>
                        비밀번호를 입력해 주세요
                    </h2>
                    <article className="mt-[40px]">
                        <div className="relative inline-flex justify-center items-center size-[80px] text-text-secondary text-[2rem] font-bold bg-gray50 border border-border-default rounded-[16px] overflow-hidden">
                            {
                                item.photoUrl ? <img className="size-full" src={item.photoUrl} alt={`${item.nickname} 프로필 이미지`} /> : item.nickname[0]
                            }
                        </div>
                        <h2 className="mt-[20px] text-sub-title">{item.nickname}</h2>
                        <div className="w-full mt-[32px] text-left [&_label]:inline-block [&_label]:mb-[12px] [&_input]:w-full"><InputPassword/></div>
                    </article>

                    <div className="relative h-[80px] mt-auto pt-[12px]">
                        <ButtonSubmitLogin profileId={item.id}/>
                    </div>
                </section>
            </form>
        </FormProvider>
    )
}
