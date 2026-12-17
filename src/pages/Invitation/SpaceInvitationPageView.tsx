// import { SvgMoitLogo } from "@/shared/icon/svg.moit.logo"
import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error"
// import { BackgroundLayer } from "@/shared/ui/BacgroundLayer"
import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"
// import { Portal } from "@/shared/ui/Portal"

import { LetterInvitation } from "@/widgets/Invitation/Letter.Invitation"

// import img from "@/assets/character-message.png"
// import { Button } from "@/shared/ui/Button"
// import { SvgClose } from "@/shared/icon/svg.close"

const SpaceInvitationPageView = () => {

    return (

        <>
            <h1 className="sr-only">모임 초대장 페이지</h1> 
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner>
                    <main className="relative">
                        <div className="absolute top-0 left-0 flex justify-end items-center w-full h-[48px] z-6">
                            <ButtonReportError/>
                        </div>
                        <LetterInvitation/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )  
}

export default SpaceInvitationPageView