import { CardComment } from "./Card.Comment"
import { CardSubwayLine } from "./Card.SubwayLine"

interface CARD_INFO {
    item : ITEM.CANDIDATES,
}

export const CardInfo = ({ item } : CARD_INFO) => {
    return (
        <dl className="mb-[24px] [&>dd]:text-gray600 [&>dd]:text-body">
            <dt className="text-title-m">{item.name}</dt>
            <dd className="mt-[4px]">{item.displayAddress}</dd>
            <dd className="flex justify-center items-center gap-[8px] h-[24px] my-[24px]">
                <CardSubwayLine subwayLines={item.subwayLines} />
            </dd>
            <dd className="h-[48px] text-text-secondary text-body break-keep">
                <CardComment sourceType={item.sourceType} aiCategory={item.aiCategory} proposerNicknames={item.proposerNicknames} proposerCount={item.proposerCount} />
            </dd>
        </dl>
    )
}