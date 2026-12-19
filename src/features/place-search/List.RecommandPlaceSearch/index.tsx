import { useFormContext, useWatch } from "react-hook-form";

import { useSearchPlaceHook } from "@/entities/places/hooks/useSearchPlaceHook";

import { useEffect } from "react";
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";
import { useInterSectionObserver } from "@/shared/hooks/useInterSectionObserver";
import { RecommandPlaceSearchItem } from "./components/SearchItem";

export const ListRecommandPlaceSearch = () => {

    const { control } = useFormContext<FORM.SPACE_STARTING_POINT_ITEM & FORM.SPACE_TASTE_COLLECTION>();

    const [inputRecommendPlace] = useWatch({ control, name: ["inputRecommendPlace"] as const });

    const { ref, isView } = useInterSectionObserver({threshold : 0});

    const { list, isFetching, fetchNextPage, isLoading, hasNextPage, total } = useSearchPlaceHook(inputRecommendPlace??"");

    useEffect(() => {
        if(!isView) return
        if(isLoading) return
        if(isFetching) return
        if(!hasNextPage) return

        fetchNextPage()
    },[isView])

    return (
        <>
            <ol className="absolute inset-0 overflow-y-auto unscrollbar [&>li.on]:bg-gray50 [&>li.on>svg]:block [&>li]:cursor-pointer">
                {
                    list.map(page => {
                        if(!page) return <></>
                        return page.items.map(el => {
                            return (
                                <RecommandPlaceSearchItem item={el} key={`${el.name}-${el.latitude}-${el.longitude}`}/>
                            )
                        })
                    })
                }

                {
                    total === 0 && <li className="mt-[70px] text-text-secondary text-center text-body">검색결과가 없습니다.</li>
                }

                <li className="h-[1px]" ref={ref}></li>
            </ol>

            {
                isFetching && 
                <div className="absolute top-0 left-0 flex justify-center items-center w-full h-full bg-[rgba(255,255,255,0.6)]"><LoadingSpinner/></div>
            }
        </>
    )
}