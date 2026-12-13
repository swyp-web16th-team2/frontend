import { useMapHook } from "@/entities/space/hooks/useMapHook";
import { useSpaceMapHook } from "@/entities/space/hooks/useSpaceMapHook"

const SpaceRoomMapPageView = () => {

    const { mapData } = useSpaceMapHook();

    const center = mapData?.center;
    
    const { mapRef } = useMapHook({
        x: center?.longitude,
        y: center?.latitude,
        draggable: false,
        showCenterMarker: true,
    });

    return (
        <>
            <h1 className="sr-only">약속장소 지도</h1>
            <main className="relative size-full">
                <div ref={mapRef} className="size-full bg-bg-canvas" aria-label={center ? `${center.name} 지도` : "모임 장소 지도"} />
                <article className="absolute bottom-0 left-0 w-full py-[24px_20px] px-[20px] bg-[#fff] z-2 rounded-[24px_24px_0_0]">
                    <h2 className="text-title-m">{mapData?.center?.name}</h2>
                    <p className="text-text-secondary text-body">{mapData?.center?.address}</p>

                    <div className="flex justify-between mt-[16px] [&>dl]:flex [&>dl]:flex-col [&>dl]:justify-center [&>dl]:w-[calc(50%-4px)] [&>dl]:h-[83px] [&>dl]:px-[12px] [&>dl]:rounded-[8px] [&_dt]:text-text-secondary [&_dd]:mt-[8px] [&_dd]:text-sub-title">
                        <dl className="bg-bg-canvas">
                            <dt>혼잡도</dt>
                            <dd>
                            {
                                mapData?.congestion ? <>정보 있음</> : <span className="text-text-secondary">정보 없음</span>
                            }
                            </dd>
                        </dl>
                        <dl className="bg-bg-canvas">
                            <dt>도로통제</dt>
                            <dd> {mapData?.roadControl ? "정보 있음" : <span className="text-text-secondary">0건</span>}</dd>
                        </dl>
                    </div>
                </article>
            </main>
        </>
    )
}

export default SpaceRoomMapPageView
