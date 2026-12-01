// import { useParams } from "react-router-dom"

import { useSharedLetterStore } from "@/entities/space/store/useSharedLetterStore";
import { LetterPaper } from "@/entities/space/ui/LetterPaper"
import { BtnLetterShare } from "@/features/Button/Button.LetterShare";
import { FormatPromiseSchedule } from "@/entities/space/util/formatPromiseSchedule";
import { useMyProfileHook } from "@/entities/space/hooks/useMyProfileHook";
import { useSpaceInfoHook } from "@/entities/space/hooks/useSpaceInfoHook";

export const LetterCreateSpaceComplete = () => {

    const { profile } = useMyProfileHook();

    const { spaceInfo } = useSpaceInfoHook();
    
    const SetLetterPaperRef = useSharedLetterStore(state => state.SetLetterPaperRef);
    
    return (
        <LetterPaper 
            ref={el => { el && SetLetterPaperRef(el) }}
            title="모임을 만들었어요!"
            subText={`함께 하고 싶은 멤버에게 초대장을 보내고\n취향 수집을 시작해 보세요!`}
            spaceHost={profile?.nickname??""} 
            spaceName={spaceInfo?.spaceName??""}
            spacePromiseSchedule={FormatPromiseSchedule(spaceInfo?.spaceSchedule??"")}
        >
            <BtnLetterShare/>
        </LetterPaper>
    )
}