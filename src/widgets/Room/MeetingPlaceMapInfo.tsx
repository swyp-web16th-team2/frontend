import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { decode } from "he"

import { useMapHook } from "@/entities/space/hooks/useMapHook";
import { useSpaceMapHook } from "@/entities/space/hooks/useSpaceMapHook"
import { SvgAlert } from "@/shared/icon/svg.alert";
import { SvgCar } from "@/shared/icon/svg.car";
import { SvgRubberCone } from "@/shared/icon/svg.rubberCone";
import { SvgSiren3 } from "@/shared/icon/svg.siren";
import { SvgSmaileOrange, SvgSmaileRed, SvgSmileGreen, SvgSmileYellow } from "@/shared/icon/svg.smile";
import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";
import { SvgClock } from "@/shared/icon/svg.clock";
import { SvgInfo } from "@/shared/icon/svg.info";
import { SvgLocation2 } from "@/shared/icon/svg.location";
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";


const roadTimeFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
});

function formatRoadTime(value: string | null) {
    if (!value) return "미정";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "미정" : roadTimeFormatter.format(date).replace(",", "");
}

const referenceTimeFormatter = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
});

function ReferenceTime({ value }: { value: string }) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;

    return <time className="text-label text-text-secondary whitespace-nowrap" dateTime={value}>{referenceTimeFormatter.format(date)} 기준</time>;
}

const roadControlTypes = {
    ACCIDENT: { Icon: SvgCar, label: "사고" },
    CONSTRUCTION: { Icon: SvgAlert, label: "공사" },
    RALLY_EVENT: { Icon: SvgSiren3, label: "집회 / 행사" },
    ETC: { Icon: SvgRubberCone, label: "기타" },
};

interface RoadControlMarkerProps {
    map: kakao.maps.Map;
    latitude: number;
    longitude: number;
    children: ReactNode;
}

function RoadControlMarker({ map, latitude, longitude, children }: RoadControlMarkerProps) {
    const [content] = useState(() => document.createElement("div"));

    useEffect(() => {
        const { CustomOverlay, LatLng } = window.kakao.maps;
        const overlay = new CustomOverlay({
            position: new LatLng(latitude, longitude),
            content,
            xAnchor: 0.5,
            yAnchor: 0.5,
            zIndex: 1,
        });
        overlay.setMap(map);
        return () => overlay.setMap(null);
    }, [map, latitude, longitude, content]);

    return createPortal(children, content);
}

export const MeetingPlaceMapInfo = () => {

    const [isRoadInfo, SetIsRoadInfo] = useState(false);

    const [ isRoadInfoDetail, SetIsRoadInfoDetail ] = useState<ITEM.ROAD_CONTROL_ITEM | null>(null)
    const detailType = isRoadInfoDetail && roadControlTypes[isRoadInfoDetail.type];

    const { mapData, isLoading } = useSpaceMapHook();
    const center = mapData?.center;
    const roadTime = !isLoading && mapData?.roadControl?.isStale && (
        <ReferenceTime value={mapData.roadControl.checkedAt} />
    );
    const radiusM = mapData?.congestion?.distanceM;
    const { map, mapRef, mapLoadFailed } = useMapHook({
        x: center?.longitude,
        y: center?.latitude,
        draggable: true,
        showCenterMarker: true,
        fitRadiusM: radiusM,
        fitPoints: mapData?.roadControl?.items,
    });

    function OnClickBackCallback() {
        if(isRoadInfoDetail) SetIsRoadInfoDetail(null);

        if(!isRoadInfoDetail) SetIsRoadInfo(false);
    }

    function OnClickRoadInfoCallback() {
        if(!mapData?.roadControl) return 
        if(mapData?.roadControl.items.length <= 0) return
        
        SetIsRoadInfo(true)
    }

    

    return (
        <div className="relative flex size-full flex-col bg-white">
            <div className="relative min-h-0 flex-1 bg-bg-canvas">
                <div ref={mapRef} className="size-full" aria-label={center ? `${center.name} 지도` : "모임 장소 지도"} />
                {!map && (
                    <div role="status" className="absolute inset-0 grid place-items-center text-body text-text-secondary">
                        {isLoading || (!mapLoadFailed && Number.isFinite(center?.longitude) && Number.isFinite(center?.latitude)) ? (
                            <span aria-label="지도 불러오는 중" role="img"><LoadingSpinner /></span>
                        ) : "지도를 불러올 수 없어요."}
                    </div>
                )}
            </div>
            {map && mapData?.roadControl?.items.map(item => {
                const { id, latitude, longitude, type } = item;
                if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
                const { Icon, label } = roadControlTypes[type];
                return (
                    <RoadControlMarker key={id} map={map} latitude={latitude} longitude={longitude}>
                        <button data-ga-button="도로통제 위치 보기"
                            type="button"
                            className="grid size-[40px] cursor-pointer place-items-center rounded-full bg-[#E23939] ring-4 ring-[#E23939]/30"
                            aria-label={`${label} 도로통제 정보 보기`}
                            aria-pressed={isRoadInfo && isRoadInfoDetail?.id === id}
                            onClick={() => {
                                SetIsRoadInfoDetail(item);
                                SetIsRoadInfo(true);
                            }}
                        >
                            <Icon aria-hidden="true" fill="white" />
                        </button>
                    </RoadControlMarker>
                );
            })}
            <div className="-mt-[24px] w-full shrink-0 py-[24px_20px] px-[20px] bg-[#fff] z-2 rounded-[24px_24px_0_0]">
                {
                    isRoadInfo ? 
                    <>
                        <button data-ga-button="장소 정보로 돌아가기" type="button" aria-label="장소 정보로 돌아가기" onClick={OnClickBackCallback} className="absolute top-[28px] left-[20px] flex justify-center items-center w-[42px] h-[40px] bg-bg-surface rounded-full">
                            <SvgArrowLeft/>
                        </button>
                    {
                        detailType ?
                        <>

                        <article className="text-gray700 text-body">
                            <div className="flex justify-center items-center size-[48px] bg-bg-error rounded-[8px]">
                                <detailType.Icon fill="#E23939" />
                            </div>
                            <p className="my-[16px_4px]">{detailType.label} {roadTime}</p>
                            <h2 className="text-text-primary text-title-m">{isRoadInfoDetail.roadName}</h2>
                            
                            <ul className="mt-[18px] space-y-[12px] [&>li]:flex [&>li]:gap-[8px] [&>li>svg]:mt-[3px]">
                                <li>
                                    <SvgClock/>  {formatRoadTime(isRoadInfoDetail.startedAt)} ~ {formatRoadTime(isRoadInfoDetail.expectedClearAt)}
                                </li>
                                <li>
                                    <SvgLocation2/> { isRoadInfoDetail.startNodeName } {">"} { isRoadInfoDetail.endNodeName } 
                                </li>
                                <li>
                                    <SvgInfo className="size-[20px] fill-gray500"/>
                                    <span className="w-[calc(100%-28px)] break-keep">{isRoadInfoDetail.control??isRoadInfoDetail.description}</span>
                                </li>
                            </ul>
                        </article>
                        </>
                        :
                        <article className="max-h-[364px]">
                            <h2 className="text-title-m">
                                {center?.name}
                            </h2>
                            <p className="mt-[4px] text-text-secondary">도로통제 {mapData?.roadControl?.count}건 {roadTime}</p>
                            <ul className="max-h-[240px] mt-[16.5px] overflow-y-auto space-y-[16px]">
                                {
                                    mapData?.roadControl?.items.map(el => {
                                        const { Icon, label } = roadControlTypes[el.type];
                                        return (
                                            <li data-ga-button="도로통제 상세 보기" key={`${el.id}-${el.description}`} className="flex justify-between items-center cursor-pointer"
                                            onClick={() => SetIsRoadInfoDetail(el)}
                                            >
                                                <div className="flex justify-center items-center size-[48px] bg-bg-error rounded-[8px]">
                                                    <Icon fill="#E23939" />
                                                </div>
                                                <dl className="w-[calc(100%-60px)]">
                                                    <dt className="w-full truncate" >{decode(el.description)}</dt>
                                                    <dd className="flex justify-between fw-full text-text-secondary text-label">
                                                        {formatRoadTime(el.startedAt)} ~ {formatRoadTime(el.expectedClearAt)}

                                                        <span>{label}</span>
                                                    </dd>
                                                </dl>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                        </article>   
                    }
                    </>
                    :
                    <article>
                        <h2 className="text-title-m">{mapData?.center?.name}</h2>
                        <p className="text-text-secondary text-body">{mapData?.center?.address}</p>

                        <div className="flex justify-between mt-[16px] [&>dl]:flex [&>dl]:flex-col [&>dl]:justify-center [&>dl]:w-[calc(50%-4px)] [&>dl]:h-[83px] [&>dl]:px-[12px] [&>dl]:rounded-[8px] [&_dt]:text-text-secondary [&_dd]:mt-[8px] [&_dd]:text-sub-title">
                            <dl className="bg-bg-canvas">
                                <dt className="flex flex-wrap items-center justify-between">
                                    혼잡도
                                    {!isLoading && mapData?.congestion?.isStale && (
                                        <ReferenceTime value={mapData.congestion.measuredAt} />
                                    )}
                                </dt>
                                <dd className="flex items-center gap-[10px]">
                                {
                                    isLoading ? (
                                        <span role="status" aria-label="혼잡도 불러오는 중"><LoadingSpinner className="size-[20px]" /></span>
                                    ) : mapData?.congestion ?
                                    <>
                                        { mapData.congestion.level === "RELAXED" && <><SvgSmileGreen/> 여유</> }
                                        { mapData.congestion.level === "NORMAL" && <><SvgSmileYellow/> 보통</> }
                                        { mapData.congestion.level === "SLIGHTLY_CROWDED" && <><SvgSmaileOrange/> 약간 붐빔</> }
                                        {  mapData.congestion.level === "CROWDED" && <><SvgSmaileRed/> 붐빔</> }
                                    </> 
                                    : 
                                    <span className="text-text-secondary">정보 없음</span>
                                }
                                </dd>
                            </dl>
                            <dl data-ga-button="도로통제 목록 보기" className="bg-bg-canvas cursor-pointer" onClick={OnClickRoadInfoCallback}>
                                <dt className="flex flex-wrap items-center justify-between">도로통제 {roadTime}</dt>
                                <dd className="flex items-center">
                                    {isLoading ? (
                                        <span role="status" aria-label="도로통제 불러오는 중"><LoadingSpinner className="size-[20px]" /></span>
                                    ) : mapData?.roadControl && (mapData.roadControl.isStale || mapData.roadControl.items.length > 0) ? (
                                        `${mapData.roadControl.count}건`
                                    ) : (
                                        <span className="text-text-secondary">정보 없음</span>
                                    )}
                                </dd>
                            </dl>
                        </div>
                    </article>
                }

            </div>
        </div>
    )
}
