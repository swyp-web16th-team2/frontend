import { Link, useParams } from "react-router-dom"

import { Button } from "@/shared/ui/Button"

export const ButtonSpaceInvitation = () => {
    
    const { roomId } = useParams();

    return (
        <Button data-ga-button="모임 참여하기" as={Link} to={`/space/invitation/${roomId}/myinfo`} className="relative w-full bg-brand600 text-white">이 모임에 함께 할래요!</Button>
    )
}