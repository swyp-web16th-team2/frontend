import { Button } from "@/shared/ui/Button"

export const BtnSetNickNameLayer = ({ onClick }: { onClick: () => void }) => {
    return (
        <Button data-ga-button="닉네임 변경하기" onClick={onClick} type="button" className={`w-full h-[48px] mt-auto text-text-primary border-border-default`}>닉네임 변경하기</Button>
    )
}