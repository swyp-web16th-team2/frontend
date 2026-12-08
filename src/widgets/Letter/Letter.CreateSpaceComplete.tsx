
import { useSharedLetterStore } from "@/entities/space/store/useSharedLetterStore";
import { LetterPaper } from "@/entities/space/ui/LetterPaper"
import { BtnLetterShare } from "@/features/Button/Button.LetterShare";
import { FormatPromiseSchedule } from "@/entities/space/util/formatPromiseSchedule";
import { useSpaceInqueryHook } from "@/entities/space/(get)/hooks/useSpaceInqueryHook";

export const LetterCreateSpaceComplete = () => {

    const { spaceInquery } = useSpaceInqueryHook();

    const SetLetterPaperRef = useSharedLetterStore(state => state.SetLetterPaperRef);
    
    return (
        <LetterPaper 
            ref={el => { el && SetLetterPaperRef(el) }}
            title="모임을 만들었어요!"
            subText={`함께 하고 싶은 멤버에게 초대장을 보내고\n취향 수집을 시작해 보세요!`}
            spaceHost={spaceInquery?.hostNickname??""} 
            spaceName={spaceInquery?.spaceName??""}
            spacePromiseSchedule={FormatPromiseSchedule(new Date().toISOString())}
        >
            <BtnLetterShare/>
        </LetterPaper>
    )
}