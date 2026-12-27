import { Button } from "@/shared/ui/Button"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"

import character from "@/assets/character-depression-right.png"

const ErrorPageView = ({ reload = false }: { reload?: boolean }) => {

    const { navigation } = useNavigateHook();

    function retry() {
        if (reload) window.location.reload();
        else if (window.history.length > 1) navigation(-1);
        else navigation("/");
    }

    return (
        <>
            <h1 className="sr-only">에러 페이지</h1>
            <main className="flex flex-col justify-center items-center h-dvh text-center">
                <img className="w-[160px] h-[120px]" src={character} alt="에러 페이지 이미지" />
                <dl className="my-[24px]">
                    <dt className="text-title-b">앗, 문제가 생겼어요</dt>
                    <dd className="mt-[8px] text-text-secondary text-body">{reload ? "연결을 확인하고 화면을 다시 불러와 주세요." : "잠시 후 다시 시도해 주세요."}</dd>
                </dl>
                <div className="flex gap-[8px]">
                    <Button data-ga-button="다시 시도" onClick={retry} className="w-[86px] border-border-default">다시 시도</Button>
                    {/* <Button data-ga-button="에러 홈 이동" onClick={() => navigation("/")} className="w-[86px] text-text-on-brand bg-brand600">홈으로</Button> */}
                </div>
            </main>
        </>
    )
}

export default ErrorPageView