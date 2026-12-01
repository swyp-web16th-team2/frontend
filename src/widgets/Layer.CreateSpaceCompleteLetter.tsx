// import { useParams } from "react-router-dom"

import { useSharedLetterStore } from "@/entities/space/store/useSharedLetterStore";
import { LetterPaper } from "@/entities/space/ui/LetterPaper"
import { BtnLetterShare } from "@/features/Button/Button.LetterShare";
import { FormatPromiseSchedule } from "@/entities/space/util/formatPromiseSchedule";

export const LayerCreateSpaceCompleteLetter = () => {

    // const { roomId, userId } = useParams();

    // console.log(roomId, userId)

    const SetLetterPaperRef = useSharedLetterStore(state => state.SetLetterPaperRef);
    
    return (
        <LetterPaper 
            ref={el => { el && SetLetterPaperRef(el) }}
            spaceHost={"모임장"} 
            spaceName={"모임이름"}
            spacePromiseSchedule={FormatPromiseSchedule(new Date().toISOString())}
        >
            <BtnLetterShare/>
        </LetterPaper>
    )
}