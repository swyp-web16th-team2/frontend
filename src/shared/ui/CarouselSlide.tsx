import { useState } from "react"
import { twMerge } from "../util/twMerge"

interface SLIDE_ITEM extends CLASS_APPEND_COMPONENT {
    active?: boolean
}

export const SlideItem = ({ children, className, active = true }:SLIDE_ITEM) => {
    // 처음 방문한 뒤에는 뒤로 이동해도 입력 상태와 취향 목록 순서를 유지한다.
    const [visited, setVisited] = useState(active)
    if (active && !visited) setVisited(true)

    return (
        <li className={twMerge("shrink-0 w-full h-full", className??"")}>
            {(active || visited) && children}
        </li>
    )
}

interface CAROUSEL_SLIDE extends CLASS_APPEND_COMPONENT {
    slideIdx : number
}

export const CarouselSlide = ({ children, slideIdx, className } : CAROUSEL_SLIDE) => {

    return (
        <div className="w-full overflow-hidden" >
            <div
                style={{left : `-${slideIdx*100}%`, transition : "0.25s ease"}}
                className={twMerge(`relative flex w-full pt-[20px]`, className??"")}
            >
                <ul className="flex w-full">
                    {children}
                </ul>
            </div>
        </div>
    )
}