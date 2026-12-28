import { PresenceDot } from "@/entities/space/ui/PresenceDot"
import { useSpaceAccessSocketHook } from "@/entities/space/hooks/useSpaceAccessSocketHook"
import { useState } from "react";
import { Link } from "react-router-dom";

import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { useSpacesProfilesHook } from "@/entities/profile/hooks/useSpacesProfilesHook";

import { Button } from "@/shared/ui/Button";

import { lazyWithSpinner } from "@/shared/ui/lazyWithSpinner";

const FormInvitationLogin = lazyWithSpinner(() => import("@/features/invitation/Form.InvitationLogin").then(module => module.FormInvitationLogin));

export const InvitationProfiles = () => {

    const [ selectedProfile, SetSelectedProfile ] = useState<ITEM.SPACE_PROFILE | null>(null);

    const { spaceInquery } = useSpaceInqueryHook();

    const { profiles, RefetchspaceProfiles } = useSpacesProfilesHook();
    const online = useSpaceAccessSocketHook({
        profileId: "guest",
        onPresence(ids) {
            if (ids.some(id => !profiles.some(profile => profile.id === id))) {
                void RefetchspaceProfiles({ cancelRefetch: false });
            }
        }
    });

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
                                    <div data-ga-button="프로필 선택" onClick={() => SetSelectedProfile(el)} className="relative inline-block">
                                        <div className="inline-flex justify-center items-center size-[80px] text-text-secondary text-center text-[2rem] font-bold bg-gray50 border border-border-default rounded-[16px] overflow-hidden">
                                            {
                                                el.photoUrl ? <img className="size-full" src={el.photoUrl} alt={`${el.nickname} 프로필 이미지`} /> : el.nickname[0]
                                            }
                                        </div>
                                        <PresenceDot online={online.has(el.id)} />
                                    </div>
                                    <h3 className="mt-[16px] text-body">{el.nickname}</h3>
                                    {el.isHost && <p className="inline-block text-text-secondary text-body">리더</p>}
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
                <FormInvitationLogin item={selectedProfile} hideCallback={() => SetSelectedProfile(null)}/>
            }
        </>
    )
}