import { useIndexedDBHook } from "@/entities/space/hooks/useIndexedDBHook"

const SpaceRoomHistoryPageView = () => {

    useIndexedDBHook();

    return (
        <>
            <main className="h-full">
                <h1 className="h-[48px] leading-[48px] text-center text-section">히스토리</h1>
                <section className="w-full h-[calc(100%-48px)] py-[20px] overflow-y-auto">
                    <h2 className="sr-only">약속 리스트</h2>
                    <div className="
                        relative
                        before:content-['']
                        before:absolute
                        before:top-[57px]
                        before:left-[12px]
                        before:w-[1px]
                        before:h-[calc(100%-57px)]
                        before:border-dotted
                        before:border-l-[1px]
                        before:border-l-border-default
                    ">
                        <p className="inline-flex flex-col items-center h-[49px]">
                            <span className="text-text-secondary text-caption">2027</span>
                            <span className="text-sub-title">2</span>
                        </p>
                        <div className="flex flex-col items-end space-y-[4px]">
                            <article className="flex flex-col-reverse w-[calc(100%-32px)] p-[20px] bg-bg-canvas rounded-[16px]">
                                <h2 className="mt-[4px] text-title-m">{"모임모임명명명"}</h2>
                                <p className="mt-[32px] text-text-secondary text-section">오후 7:30 서울숲에서</p>
                                <div className="flex justify-between items-center text-label">
                                    <p className="size-[36px] leading-[36px] text-gray700 text-center bg-bg-surface rounded-[8px]">
                                        14일
                                    </p>

                                    <p className="text-text-secondary">3명 참여</p>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default SpaceRoomHistoryPageView