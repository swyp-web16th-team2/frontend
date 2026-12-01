import { twMerge } from "../util/twMerge"

interface SLIDE_ITEM extends CLASS_APPEND_COMPONENT {
    
}

export const SlideItem = ({ children, className }:SLIDE_ITEM) => {

    
    return (
        <li className={twMerge("shrink-0 w-full h-full", className??"")}>
            {children}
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