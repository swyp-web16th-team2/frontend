import { SvgFace } from "@/shared/icon/svg.face"
import { Button } from "@/shared/ui/Button"
import { useNavigateHook } from "@/shared/hooks/useNavigateHook"

const ErrorPageView = ({ reload = false }: { reload?: boolean }) => {

    const { navigation } = useNavigateHook();

    return (
        <>
            <h1 className="sr-only">에러 페이지</h1>
            <main className="flex flex-col justify-center items-center h-dvh text-center">
                <SvgFace className="inline-block"/>
                <dl className="my-[24px]">
                    <dt className="text-title-b">앗, 문제가 생겼어요</dt>
                    <dd className="mt-[8px] text-text-secondary text-body">{reload ? "연결을 확인하고 화면을 다시 불러와 주세요." : "잠시 후 다시 시도해 주세요."}</dd>
                </dl>
                <Button data-ga-button="다시 시도" onClick={() => reload ? window.location.reload() : navigation(-1)} className="w-[86px] border-border-default">다시 시도</Button>
            </main>
        </>
    )
}

export default ErrorPageView