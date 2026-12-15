declare global {
    interface Window {
        Kakao: {
            init: (key: string) => void;
            isInitialized: () => boolean;
            Share: {
                sendDefault: (params: unknown) => void;
            };
        };
        kakao: {
            maps: {
                load: (callback: () => void) => void;
                LatLngBounds: new () => kakao.maps.LatLngBounds;
                LatLng: new (lat: number, lng: number) => kakao.maps.LatLng;
                Size: new (width: number, height: number) => kakao.maps.Size;
                Point: new (x: number, y: number) => kakao.maps.Point;
                MarkerImage: new (
                    src: string,
                    size: kakao.maps.Size,
                    options?: {
                        offset?: kakao.maps.Point;
                    }
                ) => kakao.maps.MarkerImage;
                Map: new (
                    container: HTMLElement,
                    options: {
                        center: kakao.maps.LatLng;
                        level: number;
                        disableDoubleClickZoom?: boolean;
                        minLevel?: number;
                        maxLevel?: number;
                        draggable? : boolean
                    }
                ) => kakao.maps.Map;
                Marker: new (options: {
                    position: kakao.maps.LatLng;
                    image?: kakao.maps.MarkerImage;
                }) => kakao.maps.Marker;
                Polygon: new (options: {
                    map: kakao.maps.Map;
                    path: kakao.maps.LatLng[] | kakao.maps.LatLng[][];
                    strokeOpacity: number;
                    fillColor?: string;
                    fillColor: string;
                    fillOpacity: number;
                }) => kakao.maps.Polygon;
                CustomOverlay: new (options: {
                    position: kakao.maps.LatLng;
                    content: HTMLElement | string;
                    clickable?: boolean;
                    yAnchor?: number;
                    xAnchor?: number;
                    zIndex?: number;
                }) => kakao.maps.CustomOverlay;
                event: {
                    addListener: (
                        target: kakao.maps.Map,
                        type: string,
                        handler: () => void
                    ) => void;
                    removeListener: (
                        target: kakao.maps.Map,
                        type: string,
                        handler: () => void
                    ) => void;
                };
            };
        };
    }

    namespace kakao.maps {
        class LatLng {
            constructor(lat: number, lng: number);
            getLat(): number;
            getLng(): number;
        }
        class Size {
            constructor(width: number, height: number);
        }
        class Point {
            constructor(x: number, y: number);
        }
        class MarkerImage {
            constructor(
                src: string,
                size: Size,
                options?: {
                    offset?: Point;
                }
            );
        }
        class LatLngBounds {
            extend(point: LatLng): void;
            getSouthWest(): LatLng;
            getNorthEast(): LatLng;
        }
        class Map {
            relayout(): void;
            setBounds(bounds: LatLngBounds, top: number, right: number, bottom: number, left: number): void;
            panTo(position: LatLng): void;
            getCenter(): LatLng;
            getBounds(): LatLngBounds;
            getLevel(): number;
            setLevel(level: number): void;
            setMinLevel(level: number): void;
            setMaxLevel(level: number): void;
            setDisableDoubleClickZoom(disable: boolean): void;
        }
        class Marker {
            constructor(options: {
                position: LatLng;
                image?: MarkerImage;
            });
            setMap(map: Map | null): void;
            setImage(image: MarkerImage): void;
        }
        class Polygon {
            setMap(map: Map | null): void;
        }
        class CustomOverlay {
            constructor(options: {
                position: LatLng;
                content: HTMLElement | string;
                clickable?: boolean;
                yAnchor?: number;
                xAnchor?: number;
                zIndex?: number;
            });
            setMap(map: Map | null): void;
        }
    }
}

export {};
