import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";

import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/shared/ui/Button";
import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";
import { SvgCafe } from "@/shared/icon/svg.cafe";

import { useMapHook } from "@/entities/space/hooks/useMapHook";
import { useRecommandPlaceAroundHook } from "@/entities/space/hooks/useRecommandPlaceAroundHook";
import { SvgFood } from "@/shared/icon/svg.food";
import { SvgSmile } from "@/shared/icon/svg.smile";
import { RecommandPlaceDetail } from "./RecommandPlaceDetail";

interface RECOMMAND_PLACE_AROUND_MAP {
    place: string;
    x: string;
    y: string;
    hideCallback : () => void
}

type RECOMMAND_PLACE_AROUND_CATEGORY = "cafe" | "play" | "food" | "all";
type RECOMMAND_PLACE_AROUND_MAP_FOCUS = { type: "category" } | { type: "place"; index: number };

export const RecommandPlaceAroundMap = ({ place, x, y, hideCallback }: RECOMMAND_PLACE_AROUND_MAP) => {

    const [category, setCategory] = useState<RECOMMAND_PLACE_AROUND_CATEGORY>("all");
    const [focus, setFocus] = useState<RECOMMAND_PLACE_AROUND_MAP_FOCUS | null>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const listScrollTop = useRef(0);

    const sheetRef = useRef<HTMLDivElement>(null);
    const sheetHeight = useRef(352);
    const sheetDrag = useRef<{ pointerId: number; lastY: number } | null>(null);

    const { recommandPlaceAround } = useRecommandPlaceAroundHook(place, category);

    const selectedPlace = focus?.type === "place"
        ? recommandPlaceAround[focus.index]
        : undefined;

    const firstPlace = recommandPlaceAround[0];
    const centerTarget = useMemo(() => {
        const target = focus?.type === "category" ? firstPlace : selectedPlace;
        return target && { x: target.x, y: target.y };
    }, [firstPlace, focus, selectedPlace]);

    function selectCategory(nextCategory: RECOMMAND_PLACE_AROUND_CATEGORY) {
        if (listRef.current) listRef.current.scrollTop = 0;
        listScrollTop.current = 0;
        setCategory(nextCategory);
        setFocus({ type: "category" });
    }

    const selectPlace = useCallback((index: number) => {
        if (listRef.current) listScrollTop.current = listRef.current.scrollTop;
        setFocus({ type: "place", index });
    }, []);

    const clearSelectedPlace = useCallback(() => {
        setFocus((current) => current?.type === "place" ? null : current);
    }, []);

    const { mapRef } = useMapHook(x, y, recommandPlaceAround, centerTarget, selectPlace, clearSelectedPlace);

    useLayoutEffect(() => {
        if (!selectedPlace && listRef.current) {
            listRef.current.scrollTop = listScrollTop.current;
        }
    }, [selectedPlace]);

    function OnStartSheetCallback(e: React.PointerEvent<HTMLButtonElement>) {
        if (e.button !== 0 || sheetDrag.current) return;

        e.currentTarget.setPointerCapture(e.pointerId);
        sheetDrag.current = { pointerId: e.pointerId, lastY: e.clientY };
    }

    function OnMoveSheetCallback(e: React.PointerEvent<HTMLButtonElement>) {
        const drag = sheetDrag.current;
        const sheet = sheetRef.current;
        if (!sheet || !drag || drag.pointerId !== e.pointerId) return;

        const minHeight = 352;
        const maxHeight = window.innerHeight - window.innerHeight / 8.9;
        const nextHeight = sheetHeight.current - (e.clientY - drag.lastY);
        drag.lastY = e.clientY;

        sheetHeight.current = Math.max(minHeight, Math.min(maxHeight, nextHeight));
        sheet.style.height = `${sheetHeight.current}px`;
    }

    function OnEndSheetCallback(e: React.PointerEvent<HTMLButtonElement>) {
        if (sheetDrag.current?.pointerId === e.pointerId) {
            sheetDrag.current = null;
        }
    }

    return (
        <AnimatePresence mode="wait">
            <motion.section
                initial={{opacity : 0, scale : 0.8}}
                animate={{opacity : 1, scale : 1}}
                exit={{opacity : 0}}
                transition={{duration : 0.25}}
                className="relative w-full h-full z-2"
            >
                <h2 className="absolute top-[28px] left-1/2 -translate-x-1/2 inline-flex justify-center items-center h-[40px] px-[16px] text-label bg-bg-surface border border-border-default rounded-full shadow-[3px_3px_3px_rgba(0,0,0,0.2)] z-2">{place} 둘러보기</h2>
                <button onClick={hideCallback} className="absolute top-[28px] left-[20px] inline-flex justify-center items-center w-[42px] h-[40px] bg-bg-surface border border-border-default rounded-full shadow-[3px_3px_3px_rgba(0,0,0,0.2)] z-2">
                    <SvgArrowLeft/>
                </button>
                <div ref={mapRef} className="h-full w-full" aria-label={`${place} 주변 지도`} />
   
                <div ref={sheetRef}
                className="absolute bottom-0 left-0 flex flex-col w-full h-[352px] px-[20px] bg-[#fff] rounded-[20px_20px_0_0] z-2">
                    <button
                        type="button"
                        aria-label="장소 목록 높이 조절"
                        onPointerDown={OnStartSheetCallback}
                        onPointerMove={OnMoveSheetCallback}
                        onPointerUp={OnEndSheetCallback}
                        onPointerCancel={OnEndSheetCallback}
                        onLostPointerCapture={OnEndSheetCallback}
                        className="w-full mb-[32px] touch-none cursor-ns-resize"
                    >
                        <span className="inline-block w-[60px] h-[4px] bg-bg-disabled rounded-[16px]"></span>
                    </button>
                    {selectedPlace ? (
                        <RecommandPlaceDetail place={selectedPlace} />
                    ) : (
                        <>
                            <article className="shrink-0 flex gap-[8px] mb-[24px] [&>button]:h-auto [&>button]:p-[8.5px_16px] [&>button]:border-border-default [&>button.on]:text-text-brand [&>button.on]:bg-bg-selected [&>button.on]:border-border-brand">
                                <h2 className="sr-only">카테고리 탭버튼</h2>
                                <Button onClick={() => selectCategory("all")} className={`${category === "all" && "on"}`}>전체</Button>
                                <Button onClick={() => selectCategory("cafe")} className={`${category === "cafe" && "on"}`}>카페</Button>
                                <Button onClick={() => selectCategory("food")} className={`${category === "food" && "on"}`}>식당</Button>
                                <Button onClick={() => selectCategory("play")} className={`${category === "play" && "on"}`}>놀거리</Button>
                            </article>
                            <article className="flex min-h-0 flex-1 flex-col text-left ">
                                <h2 className="h-[24px] mb-[16px] text-text-secondary text-body">총 {recommandPlaceAround.length}곳</h2>
                                <ul ref={listRef} className="block h-[calc(100%-60px)] space-y-[16px] overflow-y-auto custom-scroll">
                                    {
                                        recommandPlaceAround.map(({ placeName, type }, index) => (
                                            <li key={index}>
                                                <button type="button" onClick={() => selectPlace(index)} className="flex w-full items-center gap-[16px] text-left cursor-pointer">
                                                    <div className="flex justify-center items-center size-[48px] bg-bg-canvas border border-border-default rounded-[8px]">
                                                        { type === "cafe" && <SvgCafe/> }
                                                        { type === "food" && <SvgFood/> }
                                                        { type === "play" && <SvgSmile/> }
                                                    </div>
                                                    <dl className="w-[calc(100%-60px)]">
                                                        <dt className="w-[90%] text-body truncate">{placeName}</dt>
                                                        <dd className="text-text-secondary text-label">카페·도보 1분</dd>
                                                    </dl>
                                                </button>
                                            </li>
                                        ))
                                    }
                                </ul>
                            </article>
                        </>
                    )}
                </div>
            </motion.section>
        </AnimatePresence>
    );
};
