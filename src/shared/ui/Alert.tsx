import { Button } from "./Button"

interface ALERT {
    pending?: boolean,

    /** alert 제목 */
    title : string,

    /** alert 내용 */
    contents : string

    /** alert 닫기 콜백 */
    cancenCallback : () => void,

    /** submit 콜백 */
    submitCallback : () => void,

    /** 닫기 버튼 텍스트 */
    cancelBtnText? : string,

    /** submit 버튼 텍스트 */
    submitBtnText? : string | React.ReactElement,
}

export const Alert = ({ pending = false, title, contents, cancelBtnText, submitBtnText, cancenCallback, submitCallback } : ALERT) => {
    return (
        <div className="fixed top-0 left-0 flex justify-center items-center w-full h-full z-55">
            <article className="w-[350px] p-[24px] bg-bg-surface rounded-[20px]">
                <h3 className="text-sub-title">{title}</h3>
                <p className="mt-[8px] text-text-secondary text-left text-body whitespace-pre-line">{contents}</p>
                <div className="flex gap-[8px] mt-[24px] [&_button]:w-[168px]">
                    <Button disabled={pending} data-ga-button="알림 취소" type="button" onClick={cancenCallback} className="text-text-primary border-border-default">{cancelBtnText??"닫기"}</Button>
                    <Button disabled={pending} data-ga-button="알림 확인" type="button" onClick={submitCallback} className="text-text-on-brand bg-brand600">{submitBtnText??"확인"}</Button>
                </div>
            </article>
        </div>
    )
}