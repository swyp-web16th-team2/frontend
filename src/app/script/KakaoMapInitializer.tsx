import { useEffect } from "react";

import { LoadKakaoMaps } from "@/shared/util/LoadKakaoMaps";

export const KakaoMapInitializer = () => {
    useEffect(() => {
        void LoadKakaoMaps().catch(() => {
            // The map component displays loading failures when it mounts.
        });
    }, []);

    return null;
};
