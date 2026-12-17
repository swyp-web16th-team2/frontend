import { InputSearchMyPlace } from "@/features/place-search/Input.searchPlace";
import { ListStartingPointSearch } from "@/features/starting-point/List.StartingPointSearch";

import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";

export const ChapterMyStartingPoint = () => {

    const { spaceInquery } = useSpaceInqueryHook();

    return (
        <section className="flex flex-col h-full">
            <h2 className="text-title-b">
                <span className="block mb-[4px] text-text-secondary text-body">{spaceInquery?.spaceName??""}</span>
                <span className="whitespace-pre-line">
                    약속 당일 어디서 <br/>
                    출발하시는지 알려주세요
                </span>
            </h2>

            <InputSearchMyPlace/>
            <article className="relative flex flex-col flex-1 min-h-0 mt-[32px]">
                <h2 className="sr-only">검색한 지역 리스트</h2>
                <ListStartingPointSearch/>
            </article>
        </section>
    )
}