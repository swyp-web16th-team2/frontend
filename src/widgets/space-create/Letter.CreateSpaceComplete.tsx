
import { useSharedLetterStore } from "@/entities/space/store/useSharedLetterStore";
import { LetterPaper } from "@/entities/space/ui/LetterPaper"
import { BtnLetterShare } from "@/features/invitation/Button.LetterShare";
import { FormatPromiseSchedule } from "@/entities/space/lib/formatPromiseSchedule";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";

export const LetterCreateSpaceComplete = () => {

    const { spaceInquery } = useSpaceInqueryHook();

    const SetLetterPaperRef = useSharedLetterStore(state => state.SetLetterPaperRef);
    
    return (
        <LetterPaper 
            ref={el => { el && SetLetterPaperRef(el) }}
            title="약속을 만들었어요!"
            subText={`함께 하고 싶은 멤버에게 초대장을 보내고\n취향 수집을 시작해 보세요!`}
            spaceHost={spaceInquery?.hostNickname??""} 
            spaceName={spaceInquery?.meeting.name??""}
            spacePromiseSchedule={FormatPromiseSchedule(spaceInquery?.meeting.scheduledAt??"")}
        >
            <BtnLetterShare/>
        </LetterPaper>
    )
}