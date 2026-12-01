// import { useParams } from "react-router-dom"

import { LetterPaper } from "@/entities/space/ui/LetterPaper"
import { ButtonSpaceInvitation } from "@/features/Button/Button.SpaceInvitation"

import { FormatPromiseSchedule } from "@/entities/space/util/formatPromiseSchedule"
import { useSpaceInfoHook } from "@/entities/space/hooks/useSpaceInfoHook"

export const LetterInvitation = () => {

    const { spaceInfo } = useSpaceInfoHook();

    return (
        <LetterPaper
            title="초대장을 받았어요"
            subText={`초대장을 확인하고 함께하고 싶다면\n아래 버튼을 눌러 모임에 참여해 보세요!`}
            spaceHost={spaceInfo?.spaceHost??""} 
            spaceName={spaceInfo?.spaceName??""}
            spacePromiseSchedule={FormatPromiseSchedule(spaceInfo?.spaceSchedule??"")}
        >
            <ButtonSpaceInvitation/>
        </LetterPaper>
    )
}