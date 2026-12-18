import { lazy, Suspense, type ComponentType } from "react"
import { LoadingSpinner } from "./LoadingSpinner"

export function lazyWithSpinner<P extends object>(load: () => Promise<ComponentType<P>>, inline = false) {
    const Component = lazy(async () => ({ default: await load() }))

    return function DeferredComponent(props: P) {
        return (
            <Suspense fallback={
                <div role="status" aria-label="로딩 중" className={inline ? "grid h-full place-items-center" : "fixed inset-0 z-50 grid place-items-center bg-black/10"}>
                    <LoadingSpinner/>
                </div>
            }>
                <Component {...props}/>
            </Suspense>
        )
    }
}


export function lazyInline<P extends object>(load: () => Promise<ComponentType<P>>) {
    return lazyWithSpinner(load, true)
}
