import { Button } from "@/shared/ui/Button"
import { useNicknameLayerStore } from "@/entities/nicknames/store/useNicknameLayerStore"

export const BtnSetNickNameLayer = () => {

    const ToggleSetNicknameLayer = useNicknameLayerStore(state => state.ToggleSetNicknameLayer);

    return (
        <Button data-ga-button="닉네임 변경하기" onClick={ToggleSetNicknameLayer} type="button" className={`w-full h-[48px] mt-auto text-text-primary border-border-default`}>닉네임 변경하기</Button>
    )
}