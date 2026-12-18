
import { Link } from "react-router-dom"
import { Button } from "../../shared/ui/Button"

export const FooterIndexPage = () => {
    return (
        <footer className="w-full h-[117px] pt-[12px]">
            <Button data-ga-button="새 약속 만들기" as={Link} to={"/space/create"} className="w-full text-[#fff] rounded-[100px] bg-[#2563EB]">새 약속 만들기</Button>
            <p className="mt-[16px] text-text-secondary text-label text-center">초대받은 약속은 공유받은 링크로 접속해 주세요</p>
        </footer>       
    )
}