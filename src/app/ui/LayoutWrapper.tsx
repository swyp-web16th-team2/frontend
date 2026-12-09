import { Outlet } from "react-router-dom"

import { QueryProvider } from "../provider/QueryProvider"
import { KakaoShareInitializer } from "../script/KakaoShareInitializer"
import { KakaoMapInitializer } from "../script/KakaoMapInitializer";

export const LayoutWrapper = () => {
    return (
        <>
            <KakaoMapInitializer />
            <KakaoShareInitializer/>
            
            <QueryProvider>
                <Outlet/>
            </QueryProvider>
            
            <div id="portal-root"/>
        </>
    )
}