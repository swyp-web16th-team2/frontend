import { Outlet } from "react-router-dom"

import { QueryProvider } from "../provider/QueryProvider"
import { KakaoShareInitializer } from "../script/KakaoShareInitializer"

export const LayoutWrapper = () => {
    return (
        <>
            <KakaoShareInitializer/>
            
            <div className="max-w-[390px] mx-auto px-[20px]">
                <QueryProvider>
                    <Outlet/>
                </QueryProvider>
            </div>

            <div id="portal-root"></div>
        </>
    )
}