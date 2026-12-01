import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"
import { Button } from "@/shared/ui/Button";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"

export const LayerMyTasteSave = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const [ isVisible, SetIsVisible ] = useState(location.state?.isComplete === true);

    useEffect(() => {
        if (location.state?.isComplete !== true) return;

        const nextState = { ...location.state };
        delete nextState.isComplete;
        const { pathname, search, hash } = location;
        navigate({ pathname, search, hash }, { replace: true, state: nextState });
    }, [location, navigate]);

    return (
        <>
            {
                isVisible && 
                <>
                    <section className="relative flex flex-col justify-center items-center text-center pt-[270px] z-3">
                        <SvgCircleCheckedBrand className="size-[60px]"/>
                        <h2 className="my-[24px_8px] text-text-primary text-title-b">취향을 저장했어요!</h2>
                        <p className="text-text-secondary text-body">
                            다른 멤버들도 취향을 입력할 때까지 <br/>
                            잠시만 기다려주세요!
                        </p>
                        <Button onClick={() => SetIsVisible(false)} className="w-full mt-[150px] text-text-on-brand text-label bg-brand600">확인</Button>
                    </section>
                    <div className="fixed top-0 left-0 w-full h-full bg-[#fff] z-2">

                    </div>
                </>
            }
        </>

    )
}
