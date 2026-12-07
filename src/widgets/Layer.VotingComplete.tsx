import { Link, useLocation } from "react-router-dom"

import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"
import { Button } from "@/shared/ui/Button"

export const LayerVotingComplete = () => {

    const location = useLocation();

    return (
        <>
            <section className="flex flex-col justify-center items-center w-full h-[calc(100dvh-80px)] text-center">
                <SvgCircleCheckedBrand className="inline-block size-[60px]"/>
                <h2 className="my-[24px_8px] text-text-primary text-title-b">투표를 완료했어요!</h2>
                <p className="text-text-secondary text-body">
                    다른 멤버들도 투표를 완료할 때까지 <br/>
                    잠시만 기다려주세요!
                </p>
            </section>        
            <div className="h-[80px] pt-[12px]">  
                <Button as={Link} to={`${location.pathname}/wating`} className="w-full text-text-on-brand text-label bg-brand600">확인</Button>
            </div>
        </>
    )
}