import { ButtonReportError } from "@/features/Report-Error/Button.Report.Error";
import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { PopupSurvey } from "@/features/Popup.Survey"
import { InvitationProfiles } from "@/widgets/Invitation/Invitation.Profiles";

const SelectedProfilePageView = () => {

    return (
        <>
            <h1 className="sr-only">프로필 선택</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner className="bg-[#fff]">
                    <main className="relative h-dvh">
                        <ButtonReportError className="absolute top-[12px] right-0"/>
                        <InvitationProfiles/>
                        <div id="portal-snackbar"/>
                    </main>
                </Inner>
            </BackgroundWrapper>

            <PopupSurvey/>
        </>
    )
}

export default SelectedProfilePageView