import { LoadingSpinner } from "@/shared/ui/LoadingSpinner"

export const VotingLoadingView = () => {
    
    return (
        <section className="absolute top-0 left-0 flex flex-col justify-center items-center w-full h-dvh bg-[#fff] z-9">
            <LoadingSpinner/>
            <h2 className="my-[24px_8px] text-title-m">투표 결과를 확인하고 있어요</h2>
            <p className="text-text-secondary text-body">잠시만 기다려 주세요</p>
        </section>
    )
}