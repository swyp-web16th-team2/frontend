import { useInfiniteQuery } from "@tanstack/react-query"

class Dummy {

    장소 : string;
    구 : string;
    지하철역 : string;

    constructor(장소 : string, 구 : string, 지하철역 : string) {
        this.장소 = 장소;
        this.구 = 구;
        this.지하철역 = 지하철역;
    }
}

export const useSearchPlaceHook = (inputValue : string) => {

    const { data } = useInfiniteQuery({
        queryKey : ["place-search", inputValue],
        queryFn : async () => {
            return [
                new Dummy("강남역", "강남구", "강남역"),
                new Dummy("강남 MICE 관광특구", "강남구", "삼성역"),
                new Dummy("도산공원", "강남구", "압구정로데오역"),
            ]
        },
        // initialData : {
        //     pages : [[
        //         new Dummy("강남역", "강남구", "강남역"),
        //         new Dummy("강남 MICE 관광특구", "강남구", "삼성역"),
        //         new Dummy("도산공원", "강남구", "압구정로데오역"),
        //     ]],
        //     pageParams : [0]
        // },
        enabled : !!inputValue,
        initialPageParam : 0,
        getNextPageParam : () => {
            return undefined
        }
    })
    
    return {
        list : data?.pages??[],
        total : data?.pages.at(-1)??0
    }
}