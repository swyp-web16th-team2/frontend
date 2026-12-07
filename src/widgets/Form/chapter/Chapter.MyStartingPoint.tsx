import { InputSearchMyPlace } from "@/features/Input/Input.searchPlace";
import { ListStartingPointSearch } from "@/features/List/List.StartingPointSearch";

import { useSpaceHook } from "@/entities/space/hooks/useSpaceHook";

export const ChapterMyStartingPoint = () => {

    const { spaceInfo } = useSpaceHook();

    return (
        <section>
            <h2 className="text-title-b">
                <span className="block mb-[4px] text-text-secondary text-body">{spaceInfo?.name??""}</span>
                <span className="whitespace-pre-line">
                    약속 당일 어디서 <br/>
                    출발하시는지 알려주세요
                </span>
            </h2>

            <InputSearchMyPlace/>
            <article className="mt-[32px]">
                <h2 className="sr-only">검색한 지역 리스트</h2>
                <ListStartingPointSearch/>
            </article>
        </section>
    )
}