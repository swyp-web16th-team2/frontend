import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { SvgNotify } from "@/shared/icon/svg.notify";

import { useVotingCandidatesHook } from "../hooks/useVotingCandidatesHook";

export const NotifyText = () => {
    const { spaceInquery } = useSpaceInqueryHook();
    const { allMembersVoted, submittedBallotCount, canCloseVoting } = useVotingCandidatesHook();
    const currentMembers = spaceInquery?.meeting.currentMembers ?? 0;

    let message: string;
    if (allMembersVoted) {
        message = "투표를 종료해 주세요!";
    } else if (canCloseVoting) {
        message = "다른 멤버를 더 기다려도 돼요";
    } else if (
        canCloseVoting === false &&
        currentMembers > 1 &&
        submittedBallotCount === Math.floor(currentMembers / 2)
    ) {
        message = "한 명 더 투표하면 조기 종료할 수 있어요!";
    } else {
        return null;
    }

    const background = allMembersVoted || canCloseVoting
        ? "bg-gray900 after:border-t-gray900"
        : "bg-gray700 after:border-t-gray700";

    return (
        <p className={`absolute top-[-60px] left-1/2 -translate-x-1/2 flex items-center gap-[4px] h-[40px] px-[16px] text-text-on-brand rounded-[12px] whitespace-nowrap after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:border-t-[10px] after:border-x-[12px] after:border-x-transparent ${background}`}>
            <SvgNotify aria-hidden="true" />
            {message}
        </p>
    );
};
