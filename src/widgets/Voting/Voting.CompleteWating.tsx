import { useEffect, useLayoutEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { CarouselVotingCompleteWating } from "@/features/Carousel/VotingCompleteWating";
import { Button } from "@/shared/ui/Button";
import { NotifyText } from "@/entities/space/ui/NotifyText";
import { VotingLoadingView } from "@/entities/space/ui/VotingLoadingView";
import { Alert } from "@/shared/ui/Alert";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";

/** 실시간 통신 해야함 */
export const VotingCompleteWating = () => {

    const [ is, SetIs ] = useState<0 | 1 | 2>(0);

    const [ isPopup, SetIsPopup ] = useState(false);

    const [ isLoadingView, SetIsLoadingView ] = useState(false);

    const navigation = useNavigate();

    useLayoutEffect(() => {

        document.body.setAttribute("class","brand50");

        return () => {
            document.body.setAttribute("class","");
        }
    },[]);

    useEffect(() => {
        const timer = setTimeout(() => {
            SetIs(1);
            clearTimeout(timer);
        }, 2000);
    },[])

    const text = (() => {
        switch (is) {
            case 1 : return "다른 멤버를 더 기다려도 돼요"
            case 2 : return "투표를 종료해 해주세요!"               
        
            default : return "한 명 더 투표하면 조기 종료할 수 있어요!"
        }
    })();

    return (
        <>
            {
                isLoadingView ? 
                <VotingLoadingView/>
                :
                <>
                    <section className="min-h-[calc(100dvh-124px)] pt-[20px] text-center">
                        <h2 className="text-title-b">
                            이제 취향에 딱 맞는 <br/>
                            약속 장소에 투표해 주세요!
                        </h2>
                        <p className="my-[12px_32px] text-text-secondary text-body">
                            투표 마감까지 12시간 30분
                        </p>
                        <CarouselVotingCompleteWating/>
                    </section>
                    <div className="relative h-[76px] pt-[12px]">
                        <NotifyText isActive={is > 0} text={text} />
                        <Button onClick={() => SetIsPopup(true)} disabled={is < 1} className="w-full text-text-on-brand bg-brand600">투표 종료하기</Button>
                    </div>
                </>
            }


            {
                isPopup && 
                <BackgroundLayer>
                    <Alert
                        title="지금 투표를 종료할까요?"
                        contents={`지금까지 완료한 투표를 기준으로 결과를 정해요.\n종료 후에는 투표에 참여할 수 없어요.`}
                        cancelBtnText="더 기다리기"
                        submitBtnText="지금 종료하기"
                        cancenCallback={() => SetIsPopup(false)}
                        submitCallback={() => {
                            SetIsPopup(false);
                            document.body.setAttribute("class","");
                            SetIsLoadingView(true);
                            const timer = setTimeout(() => {
                                navigation("/space/voting/모임방아이디/프로필아이디/complete/result");
                                clearTimeout(timer);
                            },2000);
                        }}
                    />
                </BackgroundLayer>
            }
        </>
    )
}