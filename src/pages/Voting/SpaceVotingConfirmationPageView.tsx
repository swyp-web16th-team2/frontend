// import { SvgSiren } from "@/shared/icon/svg.siren"
import { BackgroundWrapper } from "@/shared/ui/BackgroundWrapper"
import { Button } from "@/shared/ui/Button"
import { Inner } from "@/shared/ui/Inner"
import { Link, useParams } from "react-router-dom"

import character from "@/assets/character-fire.png"

const SpaceVotingConfirmationPageView = () => {

    const { roomId, meetingId } = useParams();
    
    return (
        <>
            <h1 className="sr-only">멤버 약속 장소 확정 페이지</h1>
            <BackgroundWrapper>
                <Inner>
                    <main className="w-full">
                        <div className="flex flex-col justify-center items-center text-center h-[calc(100dvh-80px)]">
                            {/* <SvgSiren className="inline-block size-[60px]"/> */}
                            <img className="w-[160px] h-[120px]" src={character} alt="약속 장소 확정 케릭터 이미지" />
                            <dl>
                                <dt className="my-[24px_8px] text-text-secondary text-body">
                                    약속 장소가 정해졌어요!
                                </dt>
                                <dd className="text-title-b">
                                    멤버들과 함께 만나는 <br/>
                                    약속 장소를 확인해 보세요!
                                </dd>
                            </dl>
                        </div>
                        <div className="h-[80px] pt-[12px]"><Button data-ga-button="약속 장소 확인하기" as={Link} to={`/space/room/${roomId}/${meetingId}`} className="w-full text-text-on-brand bg-brand600">약속 장소 확인하기</Button></div>
                    </main>
                </Inner>
            </BackgroundWrapper>
        </>
    )
}

export default SpaceVotingConfirmationPageView