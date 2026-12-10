import { useInfiniteQuery } from "@tanstack/react-query"
import { API_GET_SEARCH_PLACE } from "../api/api.get.search.places";

export const useSearchPlaceHook = (inputValue : string) => {

    const { data, isLoading, isFetching, hasNextPage, fetchNextPage } = useInfiniteQuery({
        queryKey : ["place-search", inputValue],
        queryFn : ({ pageParam }) => API_GET_SEARCH_PLACE(inputValue, pageParam??1),
        enabled : !!inputValue,
        initialPageParam : 1,
        getNextPageParam : (response) => {

            if(!response || response instanceof Error) return

            const { isEnd, page } = response.meta;

            if(isEnd) return undefined

            return page+1
        }
    })
    
    return {
        list : data?.pages??[],
        total : data?.pages?.[0]?.meta.totalCount,
        isLoading,
        isFetching,
        hasNextPage,
        fetchNextPage
    }
}