import { Button } from "../ui/Button"
import { TextField } from "./TextField"

export const BottomSheet = () => {
    
    return (
        <div className="fixed top-0 left-0 w-dvw h-dvh bg-[rgba(16,16,16,0.4)]">
            <article className="absolute bottom-0 w-full p-[32px_20px_20px] bg-bg-surface rounded-[20px_20px_0_0]">
                <h2 className="mb-[20px] text-sub-title">
                    멤버들과 함께 소통할 <br/> 
                    나만의 닉네임을 입력해주세요.
                </h2>
                <TextField className="placeholder:text-text-secondary" placeholder="나만의 닉네임을 입력해 주세요."/>     
                <p className="mt-[12px] text-text-secondary text-label">최대 8자까지 입력할 수 있어요</p>       
                <Button className="w-full mt-[20px] text-text-on-brand bg-brand600" type="button">이걸로 할래요</Button>
            </article>
        </div>
    )
}