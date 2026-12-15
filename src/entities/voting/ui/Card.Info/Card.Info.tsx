import { CardComment } from "./Card.Comment"
import { CardSubwayLine } from "./Card.SubwayLine"

interface CARD_INFO {
    item : ITEM.CANDIDATES,
}

export const CardInfo = ({ item } : CARD_INFO) => {
    return (
        <dl className="relative w-full py-[32px_24px] px-[20px] bg-bg-surface [&>dd]:text-gray600 rounded-[16px] [&>dd]:text-body after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[190px] after:h-[1px] after:border-dotted  after:border-t  after:border-t-[2px]  after:border-t-border-default">
            <dt className="h-[72px] text-title-m line-clamp-2 break-words">{item.name}</dt>
            <dd className="mt-[4px]">{item.displayAddress}</dd>
            <dd className="flex justify-center items-center gap-[8px] h-[24px] my-[24px]">
                { item.subwayLines ? <CardSubwayLine subwayLines={item.subwayLines} /> : <span className="text-label">지하철 정보 없음</span>}
            </dd>
            <dd className="h-[48px] text-text-secondary text-body break-keep">
                <CardComment sourceType={item.sourceType} aiCategory={item.aiCategory} proposerNicknames={item.proposerNicknames} proposerCount={item.proposerCount} />
            </dd>
        </dl>
    )
}

