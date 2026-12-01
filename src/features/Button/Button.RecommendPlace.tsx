import { useEffect, useRef, useState } from "react"
import { useFormContext, useWatch } from "react-hook-form";

import { useSearchPlaceHook } from "@/entities/space/hooks/useSearchPlaceHook";

import { Button } from "@/shared/ui/Button"
import { Portal } from "@/shared/ui/Portal";
import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";
import { SearchBar } from "@/shared/components/SearchBar";
import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked";
import { Alert } from "@/shared/ui/Alert";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";

export const BtnRecommendPlace = () => {

    const [ isRecommendOpen, SetIsRecommendOpen ] = useState(false);
    const [ isRecommendMounted, setIsRecommendMounted ] = useState(false);
    const [ isSelectedSubmit, SetIsSelectedSubmit ] = useState(false);

    const [ selectedPlace, SetSelectedPlace ] = useState("");

    const { control, setValue } = useFormContext<SPACE_INFO_ITEM & SPACE_TASTE_COLLECTION>();

    const [ spaceName, inputRecommendPlace ] = useWatch({
        control,
        name : ["spaceName", "inputRecommendPlace"]
    });

    const { list } = useSearchPlaceHook(inputRecommendPlace ?? "");

    const debounceTimer = useRef<NodeJS.Timeout | null>(null);

    function OnInputCallback(e: React.InputEvent<HTMLInputElement>) {
        const value = e.currentTarget.value.replace(/ /g, '');

        if (debounceTimer["current"] !== null) {
            clearTimeout(debounceTimer["current"]);
            debounceTimer["current"] = null;
        }

        if (value === inputRecommendPlace) return;

        if (value === "") return setValue("inputRecommendPlace", "");

        debounceTimer["current"] = setTimeout(() => {
            debounceTimer["current"] = null;
            setValue("inputRecommendPlace", value);
        }, 500);
    }

    function OnTransitionEndCallback(event: React.TransitionEvent<HTMLElement>) {
        if (event.target === event.currentTarget && event.propertyName === "translate" && !isRecommendOpen) {
            setIsRecommendMounted(false);
        }
    }

    useEffect(() => {
        if (isRecommendOpen) {
            
            document.body.style.overflow = "hidden";
            return;
        } 
        else {
            document.body.style.overflow = "";
        }

        if(!isRecommendMounted) return

        const timeout = window.setTimeout(() => {
            
            if(selectedPlace) setValue("recommendPlace", selectedPlace);
            
            setIsRecommendMounted(false);
            clearTimeout(timeout)
        }, 250);
        
    }, [isRecommendOpen, isRecommendMounted]);
    
    return (
        <>
            <Button onClick={() => {
                setIsRecommendMounted(true);
                SetIsRecommendOpen(true);
            }} className="w-full mt-[20px] border border-border-default" type="button">장소 추천하기</Button>
            {
                isRecommendMounted &&
                <Portal portalId="replace-search-portal">
                    <div className="pointer-events-none fixed inset-0 z-50 mx-auto max-w-[390px] px-[20px]">
                        <div className="relative h-full overflow-hidden">
                            <section onTransitionEnd={OnTransitionEndCallback} className={`pointer-events-auto absolute inset-0 flex flex-col bg-white starting:-translate-x-full transition-transform duration-200 ease-out ${isRecommendOpen ? "translate-x-0" : "-translate-x-full"}`}>
                                <div className="flex items-center h-[48px]">
                                    <button type="button" onClick={() => {
                                        SetSelectedPlace("");
                                        SetIsRecommendOpen(false)
                                    }}>
                                        <SvgArrowLeft/>
                                    </button>
                                </div>
                                <h2 className="mb-[20px] text-title-b">
                                    <span className="block mb-[4px] text-text-secondary text-body">{spaceName}</span>
                                    멤버들과 함께 방문하고 싶은 <br/>
                                    장소를 알려주세요
                                </h2>
                                <SearchBar defaultValue={inputRecommendPlace??""} onInput={OnInputCallback} placeholder="장소를 입력해주세요"/>
                                <ul className="h-[42px] mt-[12px] text-text-secondary text-label [&>li]:relative [&>li]:pl-[19px] [&>li]:break-keep [&>li:before]:content-[''] [&>li:before]:absolute [&>li:before]:top-[8px] [&>li:before]:left-[9px] [&>li:before]:inline-block [&>li:before]:size-[3px] [&>li:before]:bg-text-secondary [&>li:before]:rounded-full">
                                    <li>장소는 최대 1개까지 추천할 수 있어요.</li>
                                    <li>추천한 장소는 투표 후보로 함께 보여요.</li>
                                </ul>
                                <ol className="h-[250px] overflow-y-auto unscrollbar [&>li.on]:bg-gray50 [&>li.on>svg]:block [&>li]:cursor-pointer">
                                    {
                                        list.map(page => {
                                            if(!page) return <></>

                                            return page.map((el, i) => {
                                                return (
                                                    <li key={`더미데이터-출발지점-${i}`}>
                                                        <button
                                                        type="button"
                                                        onClick={() => {
                                                            if(el.장소 === selectedPlace) return

                                                            SetSelectedPlace(el.장소);
                                                        }}
                                                        className={`flex justify-between items-center w-full h-[73px] px-[16px]`}>
                                                            <dl className="text-left">
                                                                <dt className="text-primary text-body">{el.장소}</dt>
                                                                <dd className="text-text-secondary text-label">{el.구} | {el.지하철역}</dd>
                                                            </dl>
                                                            {
                                                                selectedPlace === el.장소 && <SvgCircleCheckedBrand />
                                                            }
                                                        </button>
                                                    </li>
                                                )
                                            })
                                        })
                                    }
                                </ol>
                                <div className="h-[68px] mt-auto">
                                    <Button type="button" disabled={!selectedPlace} onClick={() => SetIsSelectedSubmit(true)} className="w-full h-[48px] text-white bg-brand600 rounded-full">이 장소 제안할래요</Button>
                                </div>
                            </section>
                        </div>
                    </div>
                </Portal>
            }

            {
                isSelectedSubmit && <Portal>
                    <BackgroundLayer>
                        <Alert 
                            title="이 장소를 추천할까요?" 
                            contents={`장소 추천은 최대 1개까지 가능해요.\n추천한 장소는 투표 후보로 함께 보여요.`}
                            cancelBtnText="취소"
                            submitBtnText="장소 추천"
                            cancenCallback={() => SetIsSelectedSubmit(false)}
                            submitCallback={() => SetIsRecommendOpen(false)}
                        />
                    </BackgroundLayer>

                </Portal>
            }
        </>
    )
}
