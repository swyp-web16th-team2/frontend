import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook"
// import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"
import { Button } from "@/shared/ui/Button"
import { Link } from "react-router-dom";

import character from "@/assets/character-checked.png"

export const LayerVotingComplete = () => {

    const { spaceInquery } = useSpaceInqueryHook();

    return (
        <>
            <section className="flex flex-col justify-center items-center w-full h-[calc(100dvh-80px)] text-center">
                <img className="w-[160px] h-[120px]" src={character} alt="투표 완료 케릭터 이미지" />
                {/* <SvgCircleCheckedBrand className="inline-block size-[60px]"/> */}
                <h2 className="my-[24px_8px] text-text-primary text-title-b">투표를 완료했어요!</h2>
                <p className="text-text-secondary text-body">
                    다른 멤버들도 투표를 완료할 때까지 <br/>
                    잠시만 기다려주세요!
                </p>
            </section>        
            <div className="h-[80px] pt-[12px]">  
                <Button data-ga-button="투표 완료 확인" as={Link} to={`/space/voting/${spaceInquery?.spaceId}/result/${spaceInquery?.meeting.id}/wating`} className="w-full text-text-on-brand text-label bg-brand600">확인</Button>
            </div>
        </>
    )
}