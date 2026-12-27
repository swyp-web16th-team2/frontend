// import { LoadingSpinner } from "@/shared/ui/LoadingSpinner"

import character from "@/assets/character-left.png"

export const VotingLoadingView = () => {
    
    return (
        <section className="fixed top-0 left-0 flex flex-col justify-center items-center w-full h-dvh bg-[#fff] z-50">
            {/* <LoadingSpinner/> */}
            <img className="w-[160px] h-[120px]" src={character} alt="투표 결과 확인 케릭터 이미지" />
            <h2 className="my-[24px_8px] text-title-m">투표 결과를 확인하고 있어요!</h2>
            <p className="text-text-secondary text-body">가장 인기있는 후보를 확인할 때 까지<br/>잠시만 기다려주세요!</p>
        </section>
    )
}