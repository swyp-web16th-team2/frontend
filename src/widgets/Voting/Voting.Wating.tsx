import { VotingTimer } from "@/entities/space/components/VotingTimer";
import { useProfileHook } from "@/entities/profile/hooks/useProfileHook";
// import { useSpaceHook } from "@/entities/space/hooks/useSpaceHook";
import { PromiseDate } from "@/entities/space/ui/PromiseDate";
import { EnteredMember } from "@/entities/space/ui/EnteredMember";
import { NotifyText } from "@/entities/space/ui/NotifyText";

import { BtnStartVoting } from "@/features/Button/Button.StartVoting";
import { useEffect, useState } from "react";

export const VotingWating = () => {

    /** 임시 로직 */
    const [ is, SetIs ] = useState(false);

    // const { spaceInfo } = useSpaceHook();

    const { profile } = useProfileHook();

    useEffect(() => {
        const timer = setTimeout(() => {
            SetIs(true);
            clearTimeout(timer);
        }, 2000);
    },[]);

    return (
        <>
            <div className="flex flex-col min-h-[calc(100dvh-48px)]">
                <div className="mt-[20px]"><VotingTimer date={new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString()}/></div>
                <section>
                    <h2 className="my-[20px_12px] text-title-b">
                        돼지꿀꿀모여라 멤버들의 <br/>
                        취향을 수집하고 있어요
                    </h2>
                    <PromiseDate date={new Date().toISOString()} />
                    <article className="mt-[32px]">
                        <h3 className="flex justify-between items-center text-section">
                            입력한 멤버
                            <span className="text-text-secondary text-label">{is ? 2 : 1}/{2}</span>
                        </h3>
                        <ul className="mt-[20px] space-y-[20px]">
                            {
                                <EnteredMember isLeader isMy nickname={profile?.nickname??""} startingPoint={"강남역"} />
                            }
                            {
                                is && 
                                <EnteredMember nickname={"멤버1"} startingPoint={"강남역"} />
                            }
                        </ul>
                    </article>
                </section>
                
                <div className="relative w-full h-[80px] mt-auto pt-[8px]">
                    <NotifyText isActive={is} text={is ? "다른 멤버를 더 기다려도 돼요" : "한 명 더 입력하면 시작할 수 있어요!"} />
                    <BtnStartVoting disabled={is}/>
                </div>
            </div>
        </>
    )
}