export type KAKAO_MAPS = Window["kakao"]["maps"];

let kakaoMapsPromise: Promise<KAKAO_MAPS> | undefined;

export function LoadKakaoMaps(): Promise<KAKAO_MAPS> {
    if (kakaoMapsPromise) return kakaoMapsPromise;

    const existingMaps = window.kakao?.maps;
    if (existingMaps?.Map) return Promise.resolve(existingMaps);

    const appKey = import.meta.env.VITE_KAKAO_KEY;
    if (!appKey) return Promise.reject(new Error("Kakao Maps app key is missing"));

    const url = new URL("https://dapi.kakao.com/v2/maps/sdk.js");
    url.searchParams.set("appkey", appKey);
    url.searchParams.set("autoload", "false");

    const script = document.createElement("script");
    script.src = url.href;
    script.async = true;

    kakaoMapsPromise = new Promise<KAKAO_MAPS>((resolve, reject) => {
        script.onload = () => {
            const maps = window.kakao?.maps;
            if (!maps?.load) {
                reject(new Error("Kakao Maps SDK is unavailable"));
                return;
            }
            maps.load(() => resolve(maps));
        };
        script.onerror = () => {
            reject(new Error(`Kakao Maps SDK request failed for ${window.location.origin}`));
        };
        document.head.appendChild(script);
    }).catch((error: unknown) => {
        script.remove();
        kakaoMapsPromise = undefined;
        throw error;
    });

    return kakaoMapsPromise;
}
