import { SubmitErrorToast } from "@/shared/ui/SubmitErrorToast"
import { Outlet } from "react-router-dom"

import { QueryProvider } from "../provider/QueryProvider"

export const LayoutWrapper = () => {
    return (
        <>
            <QueryProvider>
                <Outlet/>
            </QueryProvider>
            
            <div id="portal-root"/>
            <SubmitErrorToast/>
        </>
    )
}