// import { useParams } from "react-router-dom"

import { useSharedLetterStore } from "@/entities/space/store/useSharedLetterStore";
import { LetterPaper } from "@/entities/space/ui/LetterPaper"
import { BtnLetterShare } from "@/features/Button/Button.LetterShare";
import { FormatPromiseSchedule } from "@/entities/space/util/formatPromiseSchedule";
// import { useProfileHook } from "@/entities/profile/hooks/useProfileHook";
// import { useSpaceHook } from "@/entities/space/hooks/useSpaceHook";

export const LetterCreateSpaceComplete = () => {

    // const { profile } = useProfileHook();

    // const { spaceInfo } = useSpaceHook();
    
    const SetLetterPaperRef = useSharedLetterStore(state => state.SetLetterPaperRef);
    
    return (
        <LetterPaper 
            ref={el => { el && SetLetterPaperRef(el) }}
            title="모임을 만들었어요!"
            subText={`함께 하고 싶은 멤버에게 초대장을 보내고\n취향 수집을 시작해 보세요!`}
            spaceHost={"돼지꿀꿀모여라"} 
            spaceName={"먹짱등짱"}
            spacePromiseSchedule={FormatPromiseSchedule(new Date().toISOString())}
        >
            <BtnLetterShare/>
        </LetterPaper>
    )
}