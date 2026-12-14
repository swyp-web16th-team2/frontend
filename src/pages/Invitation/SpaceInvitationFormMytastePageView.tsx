import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { FormInvitationMytaste } from "@/features/invitation/Form.InvitationMytaste"
import { HeaderInvitationForm } from "@/widgets/Invitation/Header.InvitationForm"

const SpaceInvitationFormMytastePageView = () => {
                
    return (
        <>
            <h1 className="sr-only">초대 받은 유저 입력 폼</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner className="bg-[#fff]">
                    <div className="relative overflow-hidden">
                        <main>
                            <HeaderInvitationForm btnBackHideIdx={1}/>
                            <FormInvitationMytaste/>
                            <div id="portal-snackbar"/>
                        </main>
                    </div>
                </Inner>
                </BackgroundWrapper>
        </>
    )
}

export default SpaceInvitationFormMytastePageView