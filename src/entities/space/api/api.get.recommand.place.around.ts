import type { RECOMMAND_PLACE_AROUND_ITEM } from "../types/recommand.place.around";

export async function API_GET_RECOMMAND_PLACE_AROUND(place : string) {
    try {

        const dummy: Record<string, RECOMMAND_PLACE_AROUND_ITEM[] | undefined> = {
            "서울숲" : [
                {
                    placeName : "제이홉숲",
                    x : "127.038348551793",
                    y : "37.5439345653746",
                    type : "play"
                },
                {
                    placeName : "서울숲 느린산책의정원",
                    x : "127.03868908119459",
                    y : "37.54598873245589",
                    type : "play"
                },
                {
                    placeName : "생생정원",
                    x: "127.038213808658",
                    y: "37.5459798772291",
                    type : "play"
                },
                {
                    placeName: "라프레플루트",
                    x: "127.03943659531265",
                    y: "37.54724988369451",
                    type : "cafe"
                },
                {
                    placeName: "플래드카페",
                    x: "127.039866520503",
                    y: "37.5470875595323",
                    type : "cafe",
                },
                {
                    placeName: "엘몰리노",
                    x: "127.041169190824",
                    y: "37.5474339970936",
                    type : "food",
                },
                {
                    placeName: "엘몰리노",
                    x: "127.041169190824",
                    y: "37.5474339970936",
                    type : "food",
                }
            ]
        }

        return Object.hasOwn(dummy, place) ? dummy[place] : undefined;
    }
    catch(err) { 
        console.log(err);
        throw err;
    }
}
