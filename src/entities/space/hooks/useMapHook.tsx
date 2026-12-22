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

interface MapOptions {
    x?: number;
    y?: number;
    draggable?: boolean;
    showCenterMarker?: boolean;
    around?: ITEM.PLACE_AROUND[];
    centerTarget?: Pick<ITEM.PLACE_AROUND, "longitude" | "latitude">;
    selectedPlaceId?: string;
    onPlaceSelect?: (id: string) => void;
    onMapClick?: () => void;
    onDragEnd?: (longitude: number, latitude: number) => boolean;
    searchRadiusM?: number;
    fitRadiusM?: number;
    fitPoints?: readonly { latitude: number; longitude: number }[];
    searchLongitude?: number;
    searchLatitude?: number;
}

export const useMapHook = ({
    x, y, draggable = true, showCenterMarker = false, around, centerTarget,
    selectedPlaceId, onPlaceSelect, onMapClick, onDragEnd, searchRadiusM,
    fitRadiusM, fitPoints, searchLongitude = x, searchLatitude = y,
}: MapOptions) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<kakao.maps.Map | null>(null);
    const [mapLoadFailed, setMapLoadFailed] = useState(false);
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
        if (x === undefined || y === undefined || !Number.isFinite(x) || !Number.isFinite(y)) return;

        const container = mapRef.current;
        if (!container) return;

        let active = true;
        let centerMarker: kakao.maps.Marker | undefined;

        void LoadKakaoMaps().then((maps) => {
            if (!active) return;

            const center = new maps.LatLng(y, x);
            const instance = new maps.Map(container, {
                center,
                level: startLevel,
                minLevel,
                maxLevel,
                draggable,
            });
            if (showCenterMarker) {
                centerMarker = new maps.Marker({ position: center });
                centerMarker.setMap(instance);
            }
            setMapLoadFailed(false);
            setMap(instance);
        }).catch((error: unknown) => {
            if (!active) return;
            setMapLoadFailed(true);
            console.error(error);
        });

        return () => {
            active = false;
            centerMarker?.setMap(null);
            container.replaceChildren();
        };
    }, [x, y, draggable, showCenterMarker]);

    useEffect(() => {
        if (!map || !searchRadiusM || x === undefined || y === undefined) return;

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
        const container = mapRef.current;
        if (!map || !container || x === undefined || y === undefined) return;

        const points = fitPoints?.filter(({ latitude, longitude }) =>
            Number.isFinite(latitude) && Number.isFinite(longitude)
        );
        if (!points?.length && !fitRadiusM) return;

        const { LatLng, LatLngBounds } = window.kakao.maps;
        const bounds = new LatLngBounds();
        bounds.extend(new LatLng(y, x));
        const locations = points?.length ? points : getMapSearchBoundary(x, y, fitRadiusM ?? 0);
        for (const { latitude, longitude } of locations) {
            bounds.extend(new LatLng(latitude, longitude));
        }

        const observer = new ResizeObserver(() => {
            map.relayout();
            if (points?.length) {
                map.setBounds(bounds, 56, 36, 60, 36);
            } else {
                map.setBounds(bounds, 24, 24, 48, 24);
            }
        });
        observer.observe(container);
        return () => observer.disconnect();
    }, [map, fitRadiusM, fitPoints, x, y]);

    useEffect(() => {
        if (!map || !onMapClick) return;

        const { event } = window.kakao.maps;
        event.addListener(map, "click", onMapClick);

        return () => event.removeListener(map, "click", onMapClick);
    }, [map, onMapClick]);

    useEffect(() => {
        if (!map || !draggable || !onDragEnd || searchLatitude === undefined || searchLongitude === undefined) return;

        const { event } = window.kakao.maps;
        const handleDragEnd = () => {
            const center = map.getCenter();
            if (!onDragEnd(center.getLng(), center.getLat())) {
                map.panTo(new window.kakao.maps.LatLng(searchLatitude, searchLongitude));
            }
        };

        event.addListener(map, "dragend", handleDragEnd);
        return () => event.removeListener(map, "dragend", handleDragEnd);
    }, [map, draggable, onDragEnd, searchLatitude, searchLongitude]);

    useEffect(() => {
        if (!map || !around || !onPlaceSelect) return;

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

    return { map, mapRef, selectedMarkerContent, mapLoadFailed };
};
