import { SvgHome } from "../../shared/icon/svg.home"
import { SvgLocation } from "../../shared/icon/svg.location"
import { SvgReview } from "../../shared/icon/svg.review"

export const FooterIndexPage = () => {
    return (
        <footer className="w-full h-[85px] mt-auto">
            <nav className="flex justify-between w-full text-[12px] border-t border-t-[#EAECEE] [&>button]:inline-flex [&>button]:flex-col [&>button]:justify-center [&>button]:items-center [&>button]:w-[106px] [&>button]:h-[56px] [&>button]:text-center ">
                <button>
                    <SvgLocation/>
                    지도
                </button>
                <button>
                    <SvgHome/>
                    홈
                </button>
                <button>
                    <SvgReview/>
                    히스토리
                </button>
            </nav>
        </footer>       
    )
}