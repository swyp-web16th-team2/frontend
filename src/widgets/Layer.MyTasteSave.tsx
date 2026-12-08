import { Link } from "react-router-dom"

// import { useProfileHook } from "@/entities/profile/hooks/useProfileHook";
// import { useSpaceHook } from "@/entities/space/hooks/useSpaceHook";

import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"
import { Button } from "@/shared/ui/Button";
import { useSpaceInqueryHook } from "@/entities/space/(get)/hooks/useSpaceInqueryHook";

export const LayerMyTasteSave = () => {

    // const { profile } = useProfileHook();
    // const { spaceInfo } = useSpaceHook();

    const { spaceInquery } = useSpaceInqueryHook();

    return (
        <>
            <section className="flex flex-col justify-center items-center w-full h-[calc(100dvh-80px)] text-center">
                <SvgCircleCheckedBrand className="inline-block size-[60px]"/>
                <h2 className="my-[24px_8px] text-text-primary text-title-b">취향을 저장했어요!</h2>
                <p className="text-text-secondary text-body">
                    다른 멤버들도 취향을 입력할 때까지 <br/>
                    잠시만 기다려주세요!
                </p>
            </section>        
            <div className="h-[80px] pt-[12px]">  
                <Button as={Link} to={`/space/voting/${spaceInquery?.spaceId}`} className="w-full text-text-on-brand text-label bg-brand600">확인</Button>
            </div>
        </>

    )
}
