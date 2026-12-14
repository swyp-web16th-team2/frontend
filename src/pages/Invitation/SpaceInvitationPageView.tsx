import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { LetterInvitation } from "@/widgets/Invitation/Letter.Invitation"

const SpaceInvitationPageView = () => {

    return (

        <>
            <h1 className="sr-only">모임 초대장 페이지</h1> 
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner className="bg-[#fff]">
                    <main>
                        <LetterInvitation/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )  
}

export default SpaceInvitationPageView