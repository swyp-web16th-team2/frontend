import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Inner } from "@/shared/ui/Inner"

import { InvitationProfiles } from "@/widgets/Invitation/Invitation.Profiles";

const SelectedProfilePageView = () => {

    return (
        <>
            <h1 className="sr-only">프로필 선택</h1>
            <BackgroundWrapper className="bg-bg-canvas">
                <Inner className="bg-[#fff]">
                    <main className="relative h-dvh">
                        <InvitationProfiles/>
                        <div id="portal-snackbar"/>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default SelectedProfilePageView