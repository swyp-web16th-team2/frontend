import { FormInvitationUser } from "@/widgets/Form/Form.InvitationUser"
import { HeaderInvitationUserForm } from "@/widgets/Header/Header.InvitationUserForm"

const SpaceInvitationFormPageView = () => {
    
    return (
        <>
            <h1 className="sr-only">초대 받은 유저 입력 폼</h1>
            <HeaderInvitationUserForm/>
            <div className="relative overflow-hidden">
                <main><FormInvitationUser/></main>
            </div>
        </>
    )
}

export default SpaceInvitationFormPageView