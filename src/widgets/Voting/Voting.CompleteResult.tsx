import { useLayoutEffect, useState } from "react"

import { CarouselVotingCompleteResult } from "@/features/Carousel/VotingCompleteResult";
import { Button } from "@/shared/ui/Button";
import { Alert } from "@/shared/ui/Alert";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { useNavigate } from "react-router-dom";

export const VotingCompleteResult = () => {

    const [ isPopup, SetIsPopup ] = useState(false);

    const navigation = useNavigate();

    useLayoutEffect(() => {
        document.body.setAttribute("class","brand50-bg");

        return () => {
            document.body.setAttribute("class","");
        }
    },[])

    return (
        <>
            <section className="min-h-[calc(100dvh-128px)] pt-[20px] text-center">
                <h2 className="text-title-b">
                    전체 투표 종료 <br/>
                    투표 결과를 확인해 보세요!
                </h2>
                <p className="my-[12px_32px] text-text-secondary text-body">돼지꿀꿀모여라 최종 장소를 확정해 주세요</p>
                <CarouselVotingCompleteResult/>
            </section>
            <div className="relative h-[76px] pt-[12px]">
                <Button onClick={() => SetIsPopup(true)} className="w-full text-text-on-brand bg-brand600">이 장소로 확정할게요!</Button>
            </div>

            {
                isPopup && 
                <BackgroundLayer>
                    <Alert
                        title="약속 장소를 확정할까요?"
                        contents={`확정된 장소는 모든 멤버들에게 표시돼요.\n확정 이후에는 장소를 변경할 수 없어요.`}
                        cancelBtnText="취소"
                        submitBtnText="장소 확정하기"
                        cancenCallback={() => SetIsPopup(false)}
                        submitCallback={() => {
                            navigation("/space/room/모임방아이디/프로필아이디")
                        }}
                    />
                </BackgroundLayer>
            }
        </>
    )
}