import { useState } from "react";
import { Link } from "react-router-dom";

import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { useSpacesProfilesHook } from "@/entities/profile/hooks/useSpacesProfilesHook";

import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";
import { Button } from "@/shared/ui/Button";
import { FormProvider, useForm } from "react-hook-form";
import { InputPassword } from "@/features/profile/Input.password";
import { ButtonSubmitLogin } from "@/features/invitation/Button.SubmitLogin";
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error";

export const InvitationProfiles = () => {

    const method = useForm<{myPassword : string}>({
        defaultValues: {
            myPassword : ""
        }
    })

    const [ selectedProfile, SetSelectedProfile ] = useState<ITEM.SPACE_PROFILE | null>(null);

    const { spaceInquery } = useSpaceInqueryHook();

    const { profiles } = useSpacesProfilesHook();

    return (
            <>
                <section className="h-[calc(100dvh-80px)] pt-[48px] text-center">
                    <h2 className="text-title-b">
                        <span className="block mb-[8px] text-text-secondary text-body">{spaceInquery?.spaceName}</span>
                        프로필을 선택해 주세요
                    </h2>
                    <article className="mt-[20px]">
                    <h2 className="sr-only">프로필 목록</h2>
                    <ul className="flex flex-wrap gap-y-[40px] py-[20px] [&>li]:w-1/2">
                        {
                            profiles.map(el => {
                                return <li key={`${el.id}-${el.nickname}`}>
                                    <div data-ga-button="프로필 선택" onClick={() => SetSelectedProfile(el)} className="relative inline-flex justify-center items-center size-[80px] text-text-secondary text-[2rem] font-bold bg-gray50 border border-border-default rounded-[16px] overflow-hidden">
                                        {
                                            el.photoUrl ? <img className="w-full h-full" src={el.photoUrl} alt={`${el.nickname} 프로필 이미지`} /> : el.nickname[0]
                                        }
                                    </div>
                                    <h3 className="mt-[16px] text-body">{el.nickname}</h3>
                                </li>
                            })
                        }
                    </ul>
                    </article>
                </section>
                <div className="pt-[12px]">
                    <Button data-ga-button="새 프로필 만들기" as={Link} to={`/space/invitation/${spaceInquery?.spaceId}/form/profile`} className="w-full border-border-default">새 프로필 만들기</Button>
                </div>

            {
                selectedProfile &&
                <FormProvider {...method}>
                    <form onSubmit={e => e.preventDefault()} className="absolute top-0 left-0 w-full h-dvh bg-[#fff] overflow-hidden">    
                        <section className="relative top-0 left-0 flex flex-col w-full h-full text-center bg-[#fff] ">
                            <div className="flex justify-between items-center h-[48px] text-left">
                                <Button data-ga-button="프로필 선택 뒤로가기" onClick={() => SetSelectedProfile(null)}><SvgArrowLeft/></Button>
                                <ButtonReportError/>
                            </div>
                            <h2 className="text-title-b">
                                <span className="block mb-[8px] text-text-secondary text-body">{spaceInquery?.spaceName}</span>
                                비밀번호를 입력해 주세요
                            </h2>
                            <article className="mt-[40px]">
                                <div className="relative inline-flex justify-center items-center size-[80px] text-text-secondary text-[2rem] font-bold bg-gray50 border border-border-default rounded-[16px] overflow-hidden">
                                    {
                                        selectedProfile.photoUrl ? <img className="size-full" src={selectedProfile.photoUrl} alt={`${selectedProfile.nickname} 프로필 이미지`} /> : selectedProfile.nickname[0]
                                    }
                                </div>
                                <h2 className="mt-[20px] text-sub-title">{selectedProfile.nickname}</h2>
                                <div className="w-full mt-[32px] text-left [&_label]:inline-block [&_label]:mb-[12px] [&_input]:w-full"><InputPassword/></div>
                            </article>

                            <div className="relative h-[80px] mt-auto pt-[12px]">
                                <ButtonSubmitLogin profileId={selectedProfile.id}/>
                            </div>
                        </section>
                    </form>
                </FormProvider>
            }
        </>
    )
}