import { useEffect } from "react";

type KakaoMapInitializerProps = {
    onStatusChange: (status: "ready" | "error") => void;
};

export const KakaoMapInitializer = ({ onStatusChange }: KakaoMapInitializerProps) => {
    useEffect(() => {
        let cancelled = false;
        let script: HTMLScriptElement | undefined;

        function loadMaps() {
            const maps = window.kakao?.maps;
            if (!maps) {
                onStatusChange("error");
                return;
            }

            maps.load(() => {
                if (!cancelled) onStatusChange("ready");
            });
        }

        if (window.kakao?.maps) {
            loadMaps();
        } else {
            const url = new URL("https://dapi.kakao.com/v2/maps/sdk.js");
            url.searchParams.set("appkey", import.meta.env.VITE_KAKAO_KEY ?? "");
            url.searchParams.set("autoload", "false");

            script = document.createElement("script");
            script.src = url.href;
            script.async = true;
            script.onload = loadMaps;
            script.onerror = () => onStatusChange("error");
            document.head.appendChild(script);
        }

        return () => {
            cancelled = true;
            if (script) {
                script.onload = null;
                script.onerror = null;
                script.remove();
            }
        };
    }, [onStatusChange]);

    return null;
};
