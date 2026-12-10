import { useEffect, useRef, useState } from "react";

import { LoadKakaoMaps } from "@/shared/util/LoadKakaoMaps";
import { getMapSearchBoundary } from "../lib/mapSearchArea";
const DEFAULT_MIN_ZOOM_LEVEL = 3;
const DEFAULT_MAX_ZOOM_LEVEL = 9;
const DEFAULT_INITIAL_ZOOM_LEVEL = 1;
const MARKER_CLASS = "rounded-full bg-[#2563eb] shadow-[0_0_0_6px_rgba(37,99,235,0.30)] cursor-pointer";

const maxLevel = Math.max(DEFAULT_MIN_ZOOM_LEVEL, DEFAULT_MAX_ZOOM_LEVEL);
const minLevel = Math.min(DEFAULT_MIN_ZOOM_LEVEL, DEFAULT_MAX_ZOOM_LEVEL);
const startLevel = Math.max(minLevel, Math.min(maxLevel, DEFAULT_INITIAL_ZOOM_LEVEL));

export const useMapHook = (
    x: number,
    y: number,
    around: ITEM.PLACE_AROUND[],
    centerTarget: Pick<ITEM.PLACE_AROUND, "longitude" | "latitude"> | undefined,
    selectedPlaceId: string | undefined,
    onPlaceSelect: (id: string) => void,
    onMapClick: () => void,
    onDragEnd: (longitude: number, latitude: number) => boolean,
    searchRadiusM: number | undefined,
    searchLongitude: number,
    searchLatitude: number,
) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<kakao.maps.Map | null>(null);
    const [selectedMarkerContent] = useState(() => {
        const content = document.createElement("div");
        content.className = `flex size-[48px] items-center justify-center [&_svg]:pointer-events-none [&_path]:fill-white ${MARKER_CLASS}`;
        return content;
    });

    useEffect(() => {
        if (!map || !centerTarget) return;

        const { longitude, latitude } = centerTarget;
        if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) return;

        map.panTo(new window.kakao.maps.LatLng(latitude, longitude));
    }, [map, centerTarget]);

    useEffect(() => {
        let active = true;

        void LoadKakaoMaps().then((maps) => {
            if (!active || !mapRef.current) return;

            setMap(new maps.Map(mapRef.current, {
                center: new maps.LatLng(y, x),
                level: startLevel,
                minLevel,
                maxLevel,
                draggable: true,
            }));
        }).catch((error: unknown) => {
            if (active) console.error(error);
        });

        return () => {
            active = false;
        };
    }, [x, y]);

    useEffect(() => {
        if (!map || !searchRadiusM) return;

        const { LatLng, Polygon } = window.kakao.maps;
        const outer = [
            new LatLng(y + 5, x - 5),
            new LatLng(y + 5, x + 5),
            new LatLng(y - 5, x + 5),
            new LatLng(y - 5, x - 5),
        ];
        const boundary = getMapSearchBoundary(x, y, searchRadiusM)
            .map(({ latitude, longitude }) => new LatLng(latitude, longitude));
        const mask = new Polygon({ map, path: [outer, boundary], strokeOpacity: 0, fillColor: "#000000", fillOpacity: 0.5 });

        return () => mask.setMap(null);
    }, [map, searchRadiusM, x, y]);

    useEffect(() => {
        if (!map) return;

        const { event } = window.kakao.maps;
        event.addListener(map, "click", onMapClick);

        return () => event.removeListener(map, "click", onMapClick);
    }, [map, onMapClick]);

    useEffect(() => {
        if (!map) return;

        const { event } = window.kakao.maps;
        const handleDragEnd = () => {
            const center = map.getCenter();
            if (!onDragEnd(center.getLng(), center.getLat())) {
                map.panTo(new window.kakao.maps.LatLng(searchLatitude, searchLongitude));
            }
        };

        event.addListener(map, "dragend", handleDragEnd);
        return () => event.removeListener(map, "dragend", handleDragEnd);
    }, [map, onDragEnd, searchLatitude, searchLongitude]);

    useEffect(() => {
        if (!map) return;

        const { LatLng, CustomOverlay } = window.kakao.maps;
        const removeMarkers: (() => void)[] = [];

        for (const { latitude, longitude, externalPlaceId } of around) {
            if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

            const isSelected = externalPlaceId === selectedPlaceId;
            const dot = document.createElement("div");
            dot.className = `size-[16px] ${MARKER_CLASS}`;
            const content = isSelected ? selectedMarkerContent : dot;
            const position = new LatLng(latitude, longitude);
            const selectMarker = () => onPlaceSelect(externalPlaceId);
            content.addEventListener("click", selectMarker);

            const marker = new CustomOverlay({
                position,
                content,
                clickable: true,
                xAnchor: 0.5,
                yAnchor: 0.5,
                zIndex: isSelected ? 1 : 0,
            });

            marker.setMap(map);
            removeMarkers.push(() => {
                marker.setMap(null);
                content.removeEventListener("click", selectMarker);
            });
        }

        return () => {
            removeMarkers.forEach((removeMarker) => removeMarker());
        };
    }, [map, around, onPlaceSelect, selectedPlaceId, selectedMarkerContent]);

    return { mapRef, selectedMarkerContent };
};
