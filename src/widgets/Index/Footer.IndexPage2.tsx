
import { Link } from "react-router-dom"
import { Button } from "../../shared/ui/Button"

export const FooterIndexPage2 = () => {

    return (
        <footer className="w-full h-[68px] mt-auto">
            <Button as={Link} to={"/space/create"} className="w-full text-[#fff] rounded-[100px] bg-[#2563EB]">스페이스 만들기</Button>
        </footer>       
    )
}