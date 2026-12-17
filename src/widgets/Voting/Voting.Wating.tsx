import { useEffect, useState } from "react";

import { TasteInputTimer } from "@/entities/space/ui/TasteInputTimer";

import { PromiseDate } from "@/entities/space/ui/PromiseDate";
import { EnteredMember } from "@/entities/space/ui/EnteredMember";
import { BtnStartVoting } from "@/features/place-voting/Button.StartVoting";

import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { useVotingTasteCollectionSocketHook } from "@/entities/taste/hooks/useVotingTasteCollectionSocketHook";
import { useVotingTasteCollectionHook } from "@/entities/taste/hooks/useVotingTasteCollectionHook";

export const VotingWating = () => {

    const { mambers, tasteCollection, canStartVoting } = useVotingTasteCollectionHook();

    const { spaceInquery } = useSpaceInqueryHook();

    const { me } = useMyProfileHook();

    const { Connect, Disconnect } = useVotingTasteCollectionSocketHook();

    /** 테스트를 위한 블래그 (true 일시 10초후 타이머 종료) */
    const [isTimerTestMode] = useState(false);


    const [testExpiredAt] = useState(() => new Date(Date.now() + 10_000).toISOString());
    const createdAt = Date.parse(spaceInquery?.meeting.createdAt ?? "");
    const votingAutoStartAt = tasteCollection?.votingAutoStartAt ?? (Number.isFinite(createdAt)
        ? new Date(createdAt + 48 * 60 * 60 * 1000).toISOString()
        : "");
    const expiredAt = isTimerTestMode ? testExpiredAt : votingAutoStartAt;
    const [expiredDeadline, setExpiredDeadline] = useState<string | null>(null);
    const expired = expiredDeadline === expiredAt;
    const autoStart = expired && tasteCollection?.meetingStatus === "COLLECTING"
        && tasteCollection.meetingId === spaceInquery?.meeting.id
        && tasteCollection.completedMembers >= 2
        && tasteCollection.completedMembers < tasteCollection.expectedMembers;

    useEffect(() => {
        Connect();
        return () => {
            Disconnect()
        }
    },[]);

    return (
        <>
            <div className="flex flex-col min-h-[calc(100dvh-48px)]">
                <div className="h-[48px] mt-[20px]">
                    {
                        expiredAt &&
                        <TasteInputTimer deadline={expiredAt} onExpire={setExpiredDeadline} />
                    }
                </div>
                <section>
                    <h2 className="my-[20px_12px] text-title-b">
                        {spaceInquery?.meeting.name} 멤버들의 <br/>
                        취향을 수집하고 있어요
                    </h2>
                    <PromiseDate date={spaceInquery?.meeting.scheduledAt??""} />
                    <article className="mt-[32px]">
                        <h3 className="flex justify-between items-center text-section">
                            입력한 멤버
                            <span className="text-text-secondary text-label">{mambers.length}/{spaceInquery?.meeting.expectedMembers}</span>
                        </h3>
                        <ul className="my-[20px] space-y-[20px]">
                            {
                                mambers.map(el => <EnteredMember key={`${el.nickname}-${el.profileId}`} isLeader={el.isHost} profileImg={el.photoUrl??""} isMy={el.profileId === me?.profile.id} nickname={el.nickname} startingPoint={el.startingPointName} />)
                            }
                        </ul>
                    </article>
                </section>
                
                <div className="relative w-full h-[80px] mt-auto pt-[8px]">
                    <>
                            
                        {
                            me?.profile.isHost ?
                            <>
                                <BtnStartVoting key={spaceInquery?.meeting.id} autoStart={autoStart}/>
                            </>
                            
                            : <p className="text-text-secondary text-center text-body">
                                
                                {canStartVoting ? "지금부터 리더가 투표를 시작할 수 있어요!" : "다른 멤버들의 취향 입력을 기다리고 있어요!"}
                            </p>
                        }
                    </>

                </div>
            </div>
        </>
    )
}
