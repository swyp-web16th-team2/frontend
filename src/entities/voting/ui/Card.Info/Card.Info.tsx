import { CardComment } from "./Card.Comment"
import { CardSubwayLine } from "./Card.SubwayLine"

interface CARD_INFO {
    item : ITEM.CANDIDATES,
}

export const CardInfo = ({ item } : CARD_INFO) => {
    return (
        <dl className="relative flex flex-col w-full py-[32px_24px] px-[20px] bg-bg-surface [&>dd]:text-gray600 rounded-[16px] [&>dd]:text-body after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[190px] after:h-[1px] after:border-dotted  after:border-t  after:border-t-[2px]  after:border-t-border-default">
            <dt className="order-2 h-[72px] text-title-m line-clamp-2 break-keep">{item.name}</dt>
            {/* <dd className="order-1 mb-[20px]">{item.displayAddress}</dd> */}
            
            <dd className="order-1 mb-[20px]">
                {
                    item.sourceType === "AI" ? <>카테고리 ({item.category})</> : <>{item.displayAddress}</>
                }
            </dd>
            <dd className="order-3 flex justify-center items-center gap-[8px] h-[24px] my-[24px]">
                { item.subwayLines ? <CardSubwayLine subwayLines={item.subwayLines} /> : <span className="text-label">지하철 정보 없음</span>}
            </dd>
            <dd className="order-4 h-[48px] text-text-secondary text-body break-keep">
                <CardComment sourceType={item.sourceType} aiCategory={item.aiCategory} proposerNicknames={item.proposerNicknames} proposerCount={item.proposerCount} />
            </dd>
        </dl>
    )
}

