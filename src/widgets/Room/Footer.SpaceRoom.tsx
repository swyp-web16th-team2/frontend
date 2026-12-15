import { Link, useLocation } from "react-router-dom"

import { SvgHome, SvgHomeActive } from "@/shared/icon/svg.home"
import { SvgLocation, SvgLocationActive } from "@/shared/icon/svg.location"
import { SvgReview, SvgReviewActive } from "@/shared/icon/svg.review"
import { useSpaceHomeHook } from "@/entities/space/hooks/useSpaceHomeHook"

export const FooterSpaceRoom = () => {

    const { roomInfo } = useSpaceHomeHook();
    
    const location = useLocation();

    const isEnded = roomInfo?.status === "ENDED";

    return (
        <footer className="w-full h-[102px] mt-auto pt-[12px] border-t border-t-border-default">
            <nav className={`flex justify-around items-center text-center [&>a]:flex [&>a]:flex-col [&>a]:items-center [&>a]:gap-[9px] [&_span]:text-caption [&_span]:text-gray700 [&>a.on_svg]:fill-gray900 [&>a.on_span]:text-gray900 ${isEnded && "[&_a]:pointer-events-none"}`}>
                <Link className={`${location.pathname.includes("map") && "on"}`} to={`/space/room/${roomInfo?.spaceId}/${roomInfo?.meetingId}/map`}>
                    {
                        location.pathname.includes("map") ? <SvgLocationActive/> : <SvgLocation/>
                    }
                    <span>지도</span>
                </Link>
                <Link className={`${location.pathname === `/space/room/${roomInfo?.spaceId}/${roomInfo?.meetingId}` && "on"}`} to={`/space/room/${roomInfo?.spaceId}/${roomInfo?.meetingId}`} >
                    {
                       location.pathname === `/space/room/${roomInfo?.spaceId}/${roomInfo?.meetingId}` || location.pathname === `/space/room/${roomInfo?.spaceId}/${roomInfo?.meetingId}/close` ? <SvgHomeActive/> : <SvgHome/>
                    }
                    <span>홈</span>
                </Link>
                <Link  className={`${location.pathname.includes("history") && "on"}`} to={`/space/room/${roomInfo?.spaceId}/${roomInfo?.meetingId}/history`}>
                    {
                        location.pathname.includes("history") ? <SvgReviewActive/> : <SvgReview/>
                    }
                    <span>히스토리</span>
                </Link>
            </nav>
        </footer>
    )
}