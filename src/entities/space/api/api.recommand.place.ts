export async function API_GET_RECOMMAND_PLACE_COLLECTION(roomId : string) {
    roomId
    try {
        return [
            {
                place : "서울숲",
                address : "성동구 성수동",
                subwayLine : 2,
                comment : "우리 멤버 2명이 함께 제안한 장소 믿고 가볼까요?",
                placeX : "127.037617759165",
                placeY : "37.5443222301513",
                notice : "{멤버이름} 믿고가자",
                noticeType : "member-pick"
            },
            {
                place : "서울숲",
                address : "성동구 성수동",
                subwayLine : 2,
                comment : "우리 멤버 2명이 함께 제안한 장소 믿고 가볼까요?",
                placeX : "127.037617759165",
                placeY : "37.5443222301513",
                notice : "{멤버이름} 믿고가자",
                noticeType : "member-pick"
            },
            // {
            //     place : "광화문",
            //     address : "종로구 법정동",
            //     subwayLine : 3,
            //     comment : "멤버들의 출발 위치를 고려해 공평한 중간 위치를 추천할게요!",
            //     placeX : "126.97685309595215",
            //     placeY : "37.57596445980707",
            //     notice : "공평한 중간 위치",
            //     noticeType : "center-pick"
            // }
        ]
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}