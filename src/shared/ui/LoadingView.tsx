import { LoadingSpinner } from "./LoadingSpinner"

interface LOADING_VIEW {
    title : string,
    contents? : string
}

export const LoadingView = ({ title, contents } : LOADING_VIEW) => {

    return (
        <section className="absolute top-0 left-0 flex flex-col justify-center items-center w-full h-dvh bg-[#fff] z-9">
            <LoadingSpinner/>
            <h2 className="my-[24px_8px] text-title-m">{title}</h2>
            <p className="text-text-secondary text-body">{contents??"잠시만 기다려 주세요"}</p>
        </section>
    )
}