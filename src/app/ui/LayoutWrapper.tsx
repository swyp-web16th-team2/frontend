import { Outlet } from "react-router-dom"

import { QueryProvider } from "../provider/QueryProvider"
import { KakaoShareInitializer } from "../script/KakaoShareInitializer"
import { KakaoMapInitializer } from "../script/KakaoMapInitializer";

export const LayoutWrapper = () => {
    return (
        <>
            <KakaoMapInitializer />
            <KakaoShareInitializer/>
            
            <div className="relative max-w-[390px] mx-auto px-[20px]">
                <QueryProvider>
                    <Outlet/>
                </QueryProvider>
            </div>

            <div id="portal-root"></div>
        </>
    )
}