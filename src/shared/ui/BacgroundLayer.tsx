import { useRef } from "react"
import { Portal } from "./Portal";

interface BACKGROUND_LAYER extends LAYOUT_CHILD {
    onClick? : (e : React.MouseEvent<HTMLDivElement>) => void
}

export const BackgroundLayer = ({ onClick, children } : BACKGROUND_LAYER) => {

    const ref = useRef<HTMLDivElement>(null);

    // useLayoutEffect(() => {
    //     const layer = ref.current;
    //     const viewport = window.visualViewport;

    //     if (!layer || !viewport) return;

    //     const ResizeSyncViewPortCallback = () => {
    //         // layer.style.top = `${viewport.offsetTop}px`;
    //         layer.style.height = `${viewport.height}px`;
    //     }

    //     ResizeSyncViewPortCallback();
    //     viewport.addEventListener("resize", ResizeSyncViewPortCallback);
    //     viewport.addEventListener("scroll", ResizeSyncViewPortCallback);

    //     return () => {
    //         viewport.removeEventListener("resize", ResizeSyncViewPortCallback);
    //         viewport.removeEventListener("scroll", ResizeSyncViewPortCallback);
    //         layer.style.removeProperty("top");
    //         layer.style.removeProperty("height");
    //     };
    // }, []);

    return (
        <Portal>
            <div className="fixed inset-0 z-999">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[rgba(16,16,16,0.4)]"
                    onClick={onClick}
                />
                <div
                    ref={ref}
                    className="absolute top-0 left-0 flex w-dvw h-dvh items-center justify-center"
                    onClick={onClick}
                >
                    {children}
                </div>
            </div>
        </Portal>
    )
}
