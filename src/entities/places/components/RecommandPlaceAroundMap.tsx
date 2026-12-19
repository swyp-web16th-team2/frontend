import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/shared/ui/Button";
import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";
import { SvgCafe } from "@/shared/icon/svg.cafe";

import { useMapHook } from "@/entities/space/hooks/useMapHook";
import { isInsideMapSearchArea } from "@/entities/space/lib/mapSearchArea";
import { SvgFood } from "@/shared/icon/svg.food";
import { SvgSmile } from "@/shared/icon/svg.smile";
import { RecommandPlaceDetail } from "../../../features/place-search/RecommandPlaceAround/components/RecommandPlaceDetail";
import { PLACE_CATEGORY_LABELS } from "@/entities/places/util/constants";
import { useSearchPlaceAroundHook } from "@/entities/places/hooks/useSearchPlaceAroundHook";

interface RECOMMAND_PLACE_AROUND_MAP {
    place: string;
    x: number;
    y: number;
    hideCallback : () => void
}

const EMPTY_PLACES: ITEM.PLACE_AROUND[] = [];
const PLACE_MARKER_ICONS = {
    CAFE: <SvgCafe aria-hidden="true" />,
    FOOD: <SvgFood aria-hidden="true" />,
    PLAY: <SvgSmile aria-hidden="true" />,
};
type RECOMMAND_PLACE_AROUND_MAP_FOCUS = { type: "category" } | { type: "place"; id: string };

export const RecommandPlaceAroundMap = ({ place, x, y, hideCallback }: RECOMMAND_PLACE_AROUND_MAP) => {

    const [category, setCategory] = useState<ITEM.PLACE_CATEGORY>("ALL");
    const [focus, setFocus] = useState<RECOMMAND_PLACE_AROUND_MAP_FOCUS | null>(null);
    const [draggedCenter, setDraggedCenter] = useState<{ longitude: number; latitude: number } | null>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const listScrollTop = useRef(0);

    const sheetRef = useRef<HTMLDivElement>(null);
    const sheetHeight = useRef(352);
    const sheetDrag = useRef<{ pointerId: number; lastY: number } | null>(null);

    const searchLongitude = draggedCenter?.longitude ?? x;
    const searchLatitude = draggedCenter?.latitude ?? y;
    const { data: originData } = useSearchPlaceAroundHook(place, "ALL", x, y);
    const isSearchingFromOrigin = searchLongitude === x && searchLatitude === y;
    const origin = useMemo(() => ({ x, y }), [x, y]);
    const { data } = useSearchPlaceAroundHook(place, category, searchLongitude, searchLatitude,
        isSearchingFromOrigin ? undefined : origin);
    const searchRadiusM = originData?.radiusM;
    const isWithinSearchArea = useCallback((longitude: number, latitude: number) =>
        searchRadiusM !== undefined && isInsideMapSearchArea(x, y, searchRadiusM, longitude, latitude),
    [x, y, searchRadiusM]);
    const nearbyPlaces = useMemo(() => {
        if (!data) return EMPTY_PLACES;
        if (isSearchingFromOrigin) return data.items;
        return data.items.filter(({ longitude, latitude }) => isWithinSearchArea(longitude, latitude));
    }, [data, isSearchingFromOrigin, isWithinSearchArea]);
    const totalCount = nearbyPlaces.length;
    const selectedPlaceId = focus?.type === "place" ? focus.id : undefined;
    const selectedPlace = nearbyPlaces.find(({ externalPlaceId }) => externalPlaceId === selectedPlaceId);
    const centerTarget = focus?.type === "category" ? nearbyPlaces[0] : selectedPlace;

    function selectCategory(nextCategory: ITEM.PLACE_CATEGORY) {
        if (listRef.current) listRef.current.scrollTop = 0;
        listScrollTop.current = 0;
        setCategory(nextCategory);
        setFocus({ type: "category" });
    }

    const selectPlace = useCallback((id: string) => {
        if (listRef.current) listScrollTop.current = listRef.current.scrollTop;
        setFocus({ type: "place", id });
    }, []);

    const clearSelectedPlace = useCallback(() => {
        setFocus((current) => current?.type === "place" ? null : current);
    }, []);

    const searchFromMapCenter = useCallback((longitude: number, latitude: number) => {
        if (!isWithinSearchArea(longitude, latitude)) return false;

        if (listRef.current) listRef.current.scrollTop = 0;
        listScrollTop.current = 0;
        setFocus(null);
        setDraggedCenter({ longitude, latitude });
        return true;
    }, [isWithinSearchArea]);

    const { mapRef, selectedMarkerContent } = useMapHook({
        x, y, around: nearbyPlaces, centerTarget, selectedPlaceId,
        onPlaceSelect: selectPlace, onMapClick: clearSelectedPlace, onDragEnd: searchFromMapCenter,
        searchRadiusM, searchLongitude, searchLatitude,
    });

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
                <h2 className="absolute top-[28px] left-1/2 -translate-x-1/2 inline-flex justify-center items-center h-[40px] px-[16px] text-label bg-bg-surface border border-border-default rounded-full z-2">주변 둘러보기</h2>
                <button type="button" data-ga-button="주변 지도 닫기"
                    aria-label={selectedPlace ? "주변 장소 목록으로 돌아가기" : "주변 지도 닫기"}
                    onClick={selectedPlace ? clearSelectedPlace : hideCallback} className="absolute top-[28px] left-[20px] inline-flex justify-center items-center w-[42px] h-[40px] bg-bg-surface border border-border-default rounded-full z-2">
                    <SvgArrowLeft/>
                </button>
                <div ref={mapRef} className="h-full w-full" aria-label={`${place} 주변 지도`} />
                {selectedPlace && createPortal(
                    PLACE_MARKER_ICONS[selectedPlace.category],
                    selectedMarkerContent,
                )}
   
                <div ref={sheetRef}
                className="absolute bottom-0 left-0 flex flex-col w-full h-[352px] px-[20px] bg-[#fff] rounded-[20px_20px_0_0] z-2">
                    <button data-ga-button="장소 목록 높이 조절"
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
                                <Button data-ga-button="전체 장소 보기" onClick={() => selectCategory("ALL")} className={`${category === "ALL" && "on"}`}>전체</Button>
                                <Button data-ga-button="카페 보기" onClick={() => selectCategory("CAFE")} className={`${category === "CAFE" && "on"}`}>카페</Button>
                                <Button data-ga-button="식당 보기" onClick={() => selectCategory("FOOD")} className={`${category === "FOOD" && "on"}`}>식당</Button>
                                <Button data-ga-button="놀거리 보기" onClick={() => selectCategory("PLAY")} className={`${category === "PLAY" && "on"}`}>놀거리</Button>
                            </article>
                            <article className="flex min-h-0 flex-1 flex-col text-left ">
                                <h2 className="h-[24px] mb-[16px] text-text-secondary text-body">총 {totalCount}곳</h2>
                                <ul ref={listRef} className="block h-[calc(100%-60px)] space-y-[16px] overflow-y-auto custom-scroll">
                                    {
                                        nearbyPlaces.map(({ externalPlaceId, name, category: type, categoryDetail, walkMinutes }) => (
                                            <li key={externalPlaceId}>
                                                <button data-ga-button="주변 장소 선택" type="button" onClick={() => selectPlace(externalPlaceId)} className="flex w-full items-center gap-[16px] text-left cursor-pointer">
                                                    <div className="flex justify-center items-center size-[48px] bg-bg-canvas border border-border-default rounded-[8px]">
                                                        { type === "CAFE" && <SvgCafe/> }
                                                        { type === "FOOD" && <SvgFood/> }
                                                        { type === "PLAY" && <SvgSmile/> }
                                                    </div>
                                                    <dl className="w-[calc(100%-60px)]">
                                                        <dt className="w-[90%] text-body truncate">{name}</dt>
                                                        <dd className="text-text-secondary text-label">{categoryDetail ?? PLACE_CATEGORY_LABELS[type]}·도보 {walkMinutes}분</dd>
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
