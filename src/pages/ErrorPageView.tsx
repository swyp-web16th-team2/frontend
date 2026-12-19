import { SvgFace } from "@/shared/icon/svg.face"
import { Button } from "@/shared/ui/Button"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"

const ErrorPageView = () => {

    const { navigation } = useNavigateHook();

    return (
        <>
            <h1 className="sr-only">에러 페이지</h1>
            <main className="flex flex-col justify-center items-center h-dvh text-center">
                <SvgFace className="inline-block"/>
                <dl className="my-[24px]">
                    <dt className="text-title-b">앗, 문제가 생겼어요</dt>
                    <dd className="mt-[8px] text-text-secondary text-body">잠시 후 다시 시도해 주세요.</dd>
                </dl>
                <div className="flex gap-[8px]">
                    <Button data-ga-button="다시 시도" onClick={() => (window.history.length > 1 ? navigation(-1) : navigation("/"))} className="w-[86px] border-border-default">다시 시도</Button>
                    <Button data-ga-button="에러 홈 이동" onClick={() => navigation("/")} className="w-[86px] text-text-on-brand bg-brand600">홈으로</Button>
                </div>
            </main>
        </>
    )
}

export default ErrorPageView