import type { RECOMMAND_PLACE_AROUND_ITEM } from "@/entities/space/types/recommand.place.around";

import { SvgCafe } from "@/shared/icon/svg.cafe";
import { SvgCall } from "@/shared/icon/svg.call";
import { SvgCircleCheckedBrandDefault } from "@/shared/icon/svg.circle.checked";
import { SvgFood } from "@/shared/icon/svg.food";
import { SvgLocation2 } from "@/shared/icon/svg.location";
import { SvgSmile } from "@/shared/icon/svg.smile";
import { BackgroundLayer } from "@/shared/ui/BacgroundLayer";
import { Button } from "@/shared/ui/Button";
import { SnackBar } from "@/shared/ui/SnackBar";
import { useState } from "react";

interface RECOMMAND_PLACE_DETAIL {
    place: RECOMMAND_PLACE_AROUND_ITEM;
}

export function RecommandPlaceDetail({ place }: RECOMMAND_PLACE_DETAIL) {
    const { placeName, type, x, y } = place;

    const [ isPopup, SetIsPopup ] = useState(false);

    const [ copySuccessText, SetCopySuccessText ] = useState("");

    function OnClickOpenMapCallback(type : "kakao" | "google" | "naver") {
        
        const isMobile = /Android|iPhone|iPad|iPod/i.test(
            navigator.userAgent
        );

        const appUrls = {
            kakao: `kakaomap://look?p=${y},${x}`,
            naver: `nmap://map?lat=${y}&lng=${x}&appname=${encodeURIComponent(window.location.origin)}`,
            google: `https://www.google.com/maps/search/?api=1&query=${y},${x}`
        };

        const webUrls = {
            kakao: `https://map.kakao.com/link/map/${encodeURIComponent(placeName)},${y},${x}`,
            naver: `https://map.naver.com/p/search/${encodeURIComponent(placeName)}`,
            google: `https://www.google.com/maps/search/?api=1&query=${y},${x}`
        };

        if (isMobile) {
            window.location.href = appUrls[type];
        } else {
            window.open(webUrls[type], "_blank", "noopener,noreferrer");
        }
    }

    function OnClickCallNumberCopyCallback() {
        navigator.clipboard.writeText("0001-2027-0102")
        .then(() => {

            SetCopySuccessText("전화번호를 복사했어요!");
            const timer = setTimeout(() => {
                SetCopySuccessText("");
                clearTimeout(timer);
            }, 2000)
        })
        .catch(err => {
            console.log("RecommandPlaceDetail : clipboard 공유 실패", err)
            SetCopySuccessText("전화번호를 복사 하지 못했어요!");
            const timer = setTimeout(() => {
                SetCopySuccessText("");
                clearTimeout(timer);
            }, 2000)
        })
    }

    return (
        <>
            <article>
                <div className="flex justify-center items-center size-[48px] mb-[16px] bg-bg-canvas border border-border-default rounded-[8px]">
                    { type === "cafe" && <SvgCafe/> }
                    { type === "food" && <SvgFood/> }
                    { type === "play" && <SvgSmile/> }
                </div>
                <h2 className="text-title-b">{placeName}</h2>
                <p className="text-text-secondary text-title-body">{"일식당"}·{"도보 3분"}</p>
                <address className="mt-[16px] text-body space-y-[12px] [&>*]:flex [&>*]:items-center [&>*]:gap-[8px] [&_svg]:size-[20px]">
                    <p>
                        <SvgLocation2/>
                    서울 성동구 아차산로 1길</p>
                    <div className="flex items-center">
                        <SvgCall/>
                        <a href="tel:0001-2027-0102">0001-2027-0102</a>
                        <button onClick={OnClickCallNumberCopyCallback} className="ml-auto text-brand600">복사</button>
                    </div>
                </address>
                <Button onClick={() => SetIsPopup(true)} className="w-full mt-[32px] border-border-default">지도에서 열기</Button>
            </article>

            {
                isPopup && 
                <BackgroundLayer onClick={() => SetIsPopup(false)}>
                    <article className="w-[300px] p-[40px_20px] text-center bg-bg-surface border border-border-default rounded-[20px]">
                        <h2 className="mb-[24px] text-sub-title">
                            어떤 지도로 해당 장소를 <br/>
                            계속해서 둘러볼까요?
                        </h2>
                        <div className="flex flex-col gap-[12px] [&>button]:border-border-default">
                            <Button onClick={() => OnClickOpenMapCallback("kakao")}>카카오맵으로 열기</Button>
                            <Button onClick={() => OnClickOpenMapCallback("naver")}>네이버 지도로 열기</Button>
                            <Button onClick={() => OnClickOpenMapCallback("google")}>Google 지도로 열기</Button>
                        </div>
                    </article>
                </BackgroundLayer>
            }

            {
                copySuccessText && 
                <SnackBar icon={<SvgCircleCheckedBrandDefault/>} className="absolute bottom-[80px]" contents={copySuccessText}/>
            }
        </>
    );
}
