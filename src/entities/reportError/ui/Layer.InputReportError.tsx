import { zodResolver } from "@hookform/resolvers/zod";
import { HTTPError } from "ky";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useParams } from "react-router-dom";

import { API_POST_BUG_REPORT } from "@/entities/reportError/api/api.post.bug.report";
import { ReportErrorSchema } from "@/model/model.report.error";
import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked";
import { SvgCircleClose } from "@/shared/icon/svg.circle.close";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer"
import { Button } from "@/shared/ui/Button";
import { Inner } from "@/shared/ui/Inner";
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";
import { Portal } from "@/shared/ui/Portal"

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function IsUuid(value: string | undefined): value is string {
    return typeof value === "string" && UUID_PATTERN.test(value);
}

export const LayerInputReportError = ({hideCallback} : { hideCallback : () => void }) => {

    const { pathname } = useLocation();

    const { roomId, meetingId } = useParams();

    const [ isMount, SetIsMount ] = useState(false);

    const [ isReportComplete, SetIsReportComplete ] = useState(false);

    const { register, handleSubmit, formState : { isValid, isSubmitting } } = useForm({
        resolver : zodResolver(ReportErrorSchema),
        defaultValues : {
            reportError : ""
        }
    })

    /** transition 종료시 이벤트 */
    function OnTransitionEndCallback() {
        if(!isMount) hideCallback();
    }

    /** 백그라운드 레이어 클릭 이벤트(닉네임 버튼 닫기) */
    function OnClickLayerCallback(e : React.MouseEvent<HTMLDivElement>) {
        if(e.target !== e.currentTarget) return

        SetIsMount(false);
    }

    /** 제보 완료 레이어 버튼 클릭 이벤트 */
    function OnClickContinueCallback() {
        SetIsMount(false);
        hideCallback()
    }

    /** 제보 내용 제출 콜백 */
    async function OnClickSubmitCallback({ reportError } : REPORT_ERROR_ITEM) {
        try {
            await API_POST_BUG_REPORT({
                content: reportError,
                pagePath: pathname,
                ...(IsUuid(roomId) ? { roomId } : {}),
                ...(IsUuid(meetingId) ? { meetingId } : {}),
            });
            SetIsReportComplete(true);
        } catch (err) {
            if (err instanceof HTTPError) {
                const errorData = err.data as { code?: string; message?: string } | undefined;
                alert(`${errorData?.code ?? "ERROR"}\n\n${errorData?.message ?? "잠시 후 다시 시도해 주세요."}`);
                return;
            }
            alert("잠시 후 다시 시도해 주세요.");
        }
    }

    useEffect(() => {

        const timer = setTimeout(() => {
            SetIsMount(true);

            clearTimeout(timer);
        }, 250);

    },[])

    return (
        <Portal>
            <BackgroundLayer onClick={OnClickLayerCallback}>
                <>
                    <article className={`${isMount && "on"} absolute bottom-0 left-1/2 translate-y-[100%] -translate-1/2 w-[390px] p-[32px_20px_20px] bg-bg-surface rounded-[20px_20px_0_0] duration-200 [&.on]:translate-y-0`} onTransitionEnd={OnTransitionEndCallback}>
                        <h2 className="mb-[20px] text-sub-title whitespace-pre-line">
                            오류 제보
                        </h2>
                        <form>
                            <div className="relative w-full py-[17px] pl-[17px] pr-[58px] border border-border-default rounded-[8px]">
                                <textarea {...register("reportError")} className="w-full h-[72px] text-body resize-none custom-scroll outline-none focus:border-border-focus placeholder:text-text-secondary" placeholder={`어떤 문제가 생겼는지 알려주세요.\n예) 투표하기를 눌렀는데, 다음 화면으로 넘어가지 않아요.`} />
                                <button data-ga-button="오류 제보 닫기" type="button" className="absolute top-[24px] right-[17px]">
                                    <SvgCircleClose className="fill-text-secondary"/>
                                </button>
                            </div>
                            <Button data-ga-button="제보 내용 보내기" onClick={handleSubmit(OnClickSubmitCallback)} type="button" disabled={!isValid} className="w-full mt-[20px] text-text-on-brand bg-brand600">
                                {isSubmitting ? <LoadingSpinner className="size-[20px]"/> : "제보 내용 보내기"}
                            </Button>
                        </form>
                    </article>

                    {
                        isReportComplete &&
                        <div className="relative w-full bg-bg-surface z-99">
                            <Inner>
                                <>
                                    <section className="relative flex flex-col justify-center items-center w-full h-[calc(100dvh-80px)] text-center">
                                        <SvgCircleCheckedBrand className="inline-block size-[60px]"/>
                                        <h2 className="my-[24px_8px] text-text-primary text-title-b">투표를 완료했어요!</h2>
                                        <p className="text-text-secondary text-body">
                                            다른 멤버들도 투표를 완료할 때까지 <br/>
                                            잠시만 기다려주세요!
                                        </p>
                                    </section>
                                    <div className="h-[80px] pt-[12px]">
                                        <Button data-ga-button="계속해서 모잇 이용하기" type="button" onClick={OnClickContinueCallback} className="w-full text-text-on-brand text-label bg-brand600">계속해서 모잇 이용하기</Button>
                                    </div>                            
                                </>
                            </Inner>
                        </div>
                    }
                </>
            </BackgroundLayer>
        </Portal>
    )
}