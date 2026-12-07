import { useEffect, useRef, useState } from "react";

import { LoadKakaoMaps } from "@/shared/util/LoadKakaoMaps";
import type { RECOMMAND_PLACE_AROUND_ITEM } from "../types/recommand.place.around";

const DEFAULT_MIN_ZOOM_LEVEL = 3;
const DEFAULT_MAX_ZOOM_LEVEL = 9;
const DEFAULT_INITIAL_ZOOM_LEVEL = 1;

const maxLevel = Math.max(DEFAULT_MIN_ZOOM_LEVEL, DEFAULT_MAX_ZOOM_LEVEL);
const minLevel = Math.min(DEFAULT_MIN_ZOOM_LEVEL, DEFAULT_MAX_ZOOM_LEVEL);
const startLevel = Math.max(minLevel, Math.min(maxLevel, DEFAULT_INITIAL_ZOOM_LEVEL));

export const useMapHook = (
    x: string,
    y: string,
    around: RECOMMAND_PLACE_AROUND_ITEM[],
    centerTarget: Pick<RECOMMAND_PLACE_AROUND_ITEM, "x" | "y"> | undefined,
    onPlaceSelect: (index: number) => void,
    onMapClick: () => void,
) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<kakao.maps.Map | null>(null);

    useEffect(() => {
        if (!map || !centerTarget) return;

        const longitude = Number(centerTarget.x);
        const latitude = Number(centerTarget.y);

        if (!centerTarget.x.trim() || !centerTarget.y.trim() ||
            !Number.isFinite(longitude) || !Number.isFinite(latitude)) return;

        map.panTo(new window.kakao.maps.LatLng(latitude, longitude));
    }, [map, centerTarget]);

    useEffect(() => {
        let active = true;

        void LoadKakaoMaps().then((maps) => {
            if (!active || !mapRef.current) return;

            setMap(new maps.Map(mapRef.current, {
                center: new maps.LatLng(Number(y), Number(x)),
                level: startLevel,
                minLevel,
                maxLevel,
                draggable : false,
            }));
        }).catch((error: unknown) => {
            if (active) console.error(error);
        });

        return () => {
            active = false;
        };
    }, [x, y]);

    useEffect(() => {
        if (!map) return;

        const { event } = window.kakao.maps;
        event.addListener(map, "click", onMapClick);

        return () => event.removeListener(map, "click", onMapClick);
    }, [map, onMapClick]);

    useEffect(() => {
        if (!map) return;

        const { LatLng, CustomOverlay } = window.kakao.maps;
        const markers: kakao.maps.CustomOverlay[] = [];

        for (const [index, place] of around.entries()) {
            const latitude = Number(place.y);
            const longitude = Number(place.x);

            if (!place.y.trim() || !place.x.trim() ||
                !Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

            const dot = document.createElement("div");
            dot.className = "size-[16px] rounded-full bg-[#2563eb] shadow-[0_0_0_6px_rgba(37,99,235,0.30)] cursor-pointer";
            const position = new LatLng(latitude, longitude);
            dot.addEventListener("click", () => onPlaceSelect(index));

            const marker = new CustomOverlay({
                position,
                content: dot,
                clickable: true,
                xAnchor: 0.5,
                yAnchor: 0.5,
            });

            marker.setMap(map);
            markers.push(marker);
        }

        return () => {
            markers.forEach((marker) => marker.setMap(null));
        };
    }, [map, around, onPlaceSelect]);

    return { mapRef };
};
