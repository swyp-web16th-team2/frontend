import { Link, useParams } from "react-router-dom"

import { Button } from "@/shared/ui/Button"

import { LetterPaper } from "@/entities/space/ui/LetterPaper"

import { FormatPromiseSchedule } from "@/entities/space/lib/formatPromiseSchedule"
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook"

export const LetterInvitation = () => {

    const { roomId } = useParams();

    const { spaceInquery } = useSpaceInqueryHook();

    return (
        <LetterPaper
            title="초대장을 받았어요"
            subText={`초대장을 확인하고 함께하고 싶다면\n아래 버튼을 눌러 모임에 참여해 보세요!`}
            spaceHost={spaceInquery?.hostNickname??""} 
            spaceName={spaceInquery?.meeting.name??""}
            spacePromiseSchedule={FormatPromiseSchedule(spaceInquery?.meeting.scheduledAt??"")}
        >
            <Button data-ga-button="약속 참여하기" as={Link} to={`/space/invitation/${roomId}/profiles`} className="relative w-full bg-brand600 text-white">이 약속에 함께 할래요!</Button>
        </LetterPaper>
    )
}