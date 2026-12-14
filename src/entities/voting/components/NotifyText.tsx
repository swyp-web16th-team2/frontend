import { useMemo } from "react";


import { useVotingCandidatesHook } from "../hooks/useVotingCandidatesHook";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";

import { SvgNotify } from "@/shared/icon/svg.notify";

export const NotifyText = () => {

    const { spaceInquery } = useSpaceInqueryHook();

    const { submittedBallotCount, canCloseVoting } = useVotingCandidatesHook();

    const textStatus = useMemo(() => {

        const currentMembers = spaceInquery?.meeting.currentMembers??0;

        const minBallot = Math.floor(currentMembers/2);

        console.log(submittedBallotCount, canCloseVoting)

        if(submittedBallotCount === minBallot) {
            return "CANCELABLE"
        }
        else if(submittedBallotCount === currentMembers || canCloseVoting) {
            return "END"
        }
        else if(true) {

        }

        return ""
    },[submittedBallotCount]);

    return (
        <p className={`absolute top-[-60px] left-1/2 -translate-x-1/2 flex items-center gap-[4px] h-[40px] px-[16px] text-text-on-brand ${textStatus === "END" ? "bg-text-primary" : "bg-gray700"} rounded-[12px] whitespace-nowrap after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block ${textStatus === "END" ? "after:border-gray900" : "after:border-gray700"} after:border-gray700 after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent`}>
            <SvgNotify/>
            { textStatus === "END" && "투표를 종료해 해주세요!" }
            { textStatus === "CANCELABLE" && "다른 멤버를 더 기다려도 돼요" }
            {/* 한 명 더 투표하면 조기 종료할 수 있어요! */}
        </p>
    )
}