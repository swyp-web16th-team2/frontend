interface CARD_COMMENT {
    sourceType : ITEM.CANDIDATES["sourceType"],
    aiCategory : ITEM.CANDIDATES["aiCategory"],
    proposerNicknames : ITEM.CANDIDATES["proposerNicknames"],
    proposerCount : ITEM.CANDIDATES["proposerCount"]
}

export const CardComment = ({ sourceType, aiCategory, proposerNicknames, proposerCount } : CARD_COMMENT) => {

    if(sourceType === "USER") {
        return proposerCount > 1 ? 
        <> 
            우리 멤버 {proposerCount}명이 함께 <br/>
            제안한 장소 믿고 가볼까요?                                                            
        </>
        :
        <>
        
            {proposerNicknames[0]} 멤버가 <br/>
            제안한 장소 믿고 가볼까요?     
        </>
    }
    else if(sourceType === "AI") {
        switch (aiCategory) {
            case "COMMON_TASTE":return <>멤버들의 겹치는 취향을 발견해<br/>딱 맞는 장소를 추천할게요!</>
            case "MIDPOINT": return <>멤버들의 출발 위치를 고려해<br/>공평한 중간 위치를 추천할게요!</>
            case "NEARBY" : return <>중간 위치 근처에 인기가 많은<br/>장소도 함께 추천할게요!</>
        
            default:
                return proposerCount > 1 ?  
                <> 
                    우리 멤버 {proposerCount}명이 함께 <br/>
                    제안한 장소 믿고 가볼까요?                                                            
                </>
                :
                <>
                    {proposerNicknames[0]} 멤버가 <br/>
                    제안한 장소 믿고 가볼까요?     
                </>
        }
    }
    else {
        return <></>
    }
}