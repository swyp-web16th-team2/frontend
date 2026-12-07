// import { useParams } from "react-router-dom"

import { LetterPaper } from "@/entities/space/ui/LetterPaper"
import { ButtonSpaceInvitation } from "@/features/Button/Button.SpaceInvitation"

import { FormatPromiseSchedule } from "@/entities/space/util/formatPromiseSchedule"
// import { useSpaceHook } from "@/entities/space/hooks/useSpaceHook"

export const LetterInvitation = () => {

    // const { spaceInfo } = useSpaceHook();

    return (
        <LetterPaper
            title="초대장을 받았어요"
            subText={`초대장을 확인하고 함께하고 싶다면\n아래 버튼을 눌러 모임에 참여해 보세요!`}
            spaceHost={"돼지꿀꿀모여라"} 
            spaceName={"먹짱등짱"}
            spacePromiseSchedule={FormatPromiseSchedule(new Date().toISOString())}
        >
            <ButtonSpaceInvitation/>
        </LetterPaper>
    )
}