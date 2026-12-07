import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { SvgInfo } from "@/shared/icon/svg.info"
import { Button } from "@/shared/ui/Button"

import { useVotingProgressStore } from "@/entities/space/store/useVotingProgressStore"
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";

import { Alert } from "@/shared/ui/Alert";

export const ButtonSubmitVoting = () => {

    const navigation = useNavigate();

    const totalVoting = 5;

    const currentVotingLength = useVotingProgressStore(state => state.currentVoting.size);

    const [ isSubmit, SetIsSubmit ] = useState(false);

    function OnClickSubmitCallback() {
        navigation(`/space/voting/모임방아이디/프로필아이디/complete`)
    }
    
    return (
        <>
        {
            (totalVoting >= 5 && currentVotingLength < 2) &&
            <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 min-w-[201px] inline-flex items-center gap-[5px] h-[40px] px-[16px] text-text-on-brand text-body bg-gray900 rounded-[12px] after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:block  after:border-gray900 after:border-t-[10px] after:border-r-[12px] after:border-l-[12px] after:border-l-transparent after:border-r-transparent">
                <SvgInfo/> 1개 더 투표할 수 있어요!
            </div>
        }
            <Button onClick={() => SetIsSubmit(true)} className="w-full text-text-on-brand bg-brand600">이렇게 투표할게요</Button>

            {
                isSubmit && 
                <BackgroundLayer>
                    <Alert 
                        title={(totalVoting >= 5 && currentVotingLength < 2) ? "1개만 투표할까요?" : "선택한 장소에 투표할까요?"} 
                        contents={(totalVoting >= 5 && currentVotingLength < 2) ? "투표하기를 누르면 내가 선택한 1곳에\n투표가 진행돼요." : "투표하기를 누르면 내가 선택한 2곳에 1표씩\n투표가 진행돼요."}
                        cancelBtnText="다시 고르기"
                        submitBtnText="투표하기"
                        cancenCallback={() => SetIsSubmit(false)}
                        submitCallback={OnClickSubmitCallback}
                    />
                </BackgroundLayer>
            }
        </>
    )
}