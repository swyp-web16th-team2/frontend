import type { ComponentPropsWithRef } from "react";

type INHERIT = ComponentPropsWithRef<"div"> & LAYOUT_CHILD;

interface LETTER_PAPER extends INHERIT {
    /** 메인 타이틀 */
    title : string,

    /** 메인 타이틀 서브 텍스트 */
    subText : string,
    
    /** 모임 장 */
    spaceHost : string,
    
    /** 모임 이름 */
    spaceName : FORM.SPACE_INFO_ITEM["spaceName"],

    /** 약속 일정 */
    spacePromiseSchedule : FORM.SPACE_INFO_ITEM["spacePromiseSchedule"],

}

export const LetterPaper = ({ ref, title, subText, spaceHost, spaceName, spacePromiseSchedule, children } : LETTER_PAPER) => {

    return (
        <section className="fixed inset-0 text-center z-5 bg-bg-canvas">
            <h2 className="sr-only">{spaceName} 모임 초대장</h2>
            <div className="max-w-[390px] h-full mx-auto pt-[68px] bg-brand50">
                <div className="flex flex-col w-full mt-[32px]">
                    <dl className="h-[96px]">
                        <dt className="text-text-primary text-title-b">{title}</dt>
                        <dd className="mt-[12px] text-text-secondary text-body whitespace-pre-line">
                            {subText}
                        </dd>
                    </dl>
                    <div className="relative isolate [--fold-offset:clamp(52px,calc(12dvh-16px),80px)] h-[calc(100dvh-216px)] mt-[32px]">
                        <div ref={ref}>
                            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[clamp(112px,22dvh,176px)] bottom-0 -z-10 rounded-t-3xl bg-[#B1D0F7]" />
                            {/* 편지지 */}
                            <article className="relative mx-5 rounded-t-3xl bg-white px-4 pt-[clamp(20px,calc(10dvh-36px),40px)] pb-[var(--fold-offset)] text-center text-section leading-relaxed text-text-primary wrap-anywhere">
                                <h3 className="mb-[clamp(12px,calc(6dvh-22px),24px)] text-sub-title text-gray600">초대장</h3>
                                <p className="text-gray900">
                                    <span className="text-brand600">{spaceName}</span>에 초대합니다.
                                </p>
                                <p className="mt-[12px] text-gray900">
                                    <time dateTime={spacePromiseSchedule} className="text-brand600">{spacePromiseSchedule}</time><br />
                                    우리 함께 하지 않을래요?
                                </p>
                                <p className="mt-[12px] text-gray900">장소는... <span className="text-brand600">더보기</span></p>
                                <p className="mt-[24px] text-text-secondary">
                                    {spaceName} 회장<br />
                                    <span className="text-brand600">{spaceHost}</span> 드림
                                </p>
                            </article>
                            <div className="relative flex min-h-[clamp(96px,calc(30dvh-92px),160px)] items-end px-5 pb-[max(20px,env(safe-area-inset-bottom))]">
                                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[calc(-1*var(--fold-offset))] bottom-0 bg-[#D8E6FA] [clip-path:polygon(0_0,50%_104px,100%_0,100%_100%,0_100%)]" >
                                </div>
                                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-5 bottom-0 bg-[#B1D0F7] [clip-path:polygon(0_58px,45%_2px,50%_0,55%_2px,100%_58px,100%_100%,0_100%)]" ></div>
                            </div>
                        </div>
                
                        <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-[calc(100%-40px)]">
                            {/* <div id="portal-snackbar"></div> */}
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}