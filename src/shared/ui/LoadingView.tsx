import { LoadingSpinner } from "./LoadingSpinner"

interface LOADING_VIEW {
    title : string,
    contents? : string,
    img? : string
}

export const LoadingView = ({ title, contents, img } : LOADING_VIEW) => {

    return (
        <section className="absolute top-0 left-0 flex flex-col justify-center items-center w-full h-dvh bg-[#fff] z-9">
            {img ? <img className="w-[160px] h-[120px]" src={img} alt="로딩화면 케릭터 이미지" /> : <LoadingSpinner/>}
            <h2 className="my-[24px_8px] text-title-m">{title}</h2>
            <p className="text-text-secondary text-center text-body whitespace-pre-line">{contents??"잠시만 기다려 주세요"}</p>
        </section>
    )
}