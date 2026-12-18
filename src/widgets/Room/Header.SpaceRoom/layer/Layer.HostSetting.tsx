import { useEffect, useState, type TransitionEvent } from "react";

import { SvgArrowLeft } from "@/shared/icon/svg.arrow.left";
import { SvgPencil } from "@/shared/icon/svg.pencil";

import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";

import { Link, useParams } from "react-router-dom";
import { SnackBar } from "@/shared/ui/SnackBar";
import { SvgCircleCheckedBrandDefault } from "@/shared/icon/svg.circle.checked";
import { lazyWithSpinner } from "@/shared/ui/lazyWithSpinner"

const FormPatchProfile = lazyWithSpinner(() => import("@/features/profile/Form.PatchProfile").then(module => module.FormPatchProfile))
const FormPatchMeetingSchedule = lazyWithSpinner(() => import("@/features/meeting-management/Form.PatchMeetingSchedule").then(module => module.FormPatchMeetingSchedule))
const FormPatchMeetingName = lazyWithSpinner(() => import("@/features/meeting-management/Form.PatchMeetingName").then(module => module.FormPatchMeetingName))

interface HOST_SETTING_BOX extends LAYOUT_CHILD {
    hideCallback : () => void
}

export const LayerHostSetting = ({ hideCallback } : HOST_SETTING_BOX) => {

    const { roomId, meetingId } = useParams();

    const [ isOpen, setIsOpen ] = useState(true);

    const [ isMenu, SetIsMenu ] = useState<"PROFILE" | "SCHEDULE" | "NAME" | "">("");

    const [ snackBarText, SetSnackBarText ] = useState("")

    const { me } = useMyProfileHook();

    function OnTransitionEndCallback(event: TransitionEvent<HTMLElement>) {
        if (event.target === event.currentTarget && event.propertyName === "translate" && !isOpen) {
            hideCallback();
        }
    }

    useEffect(() => {
        
        if(snackBarText) {
            const timer = setTimeout(() => {
                SetSnackBarText("");
                clearTimeout(timer);
            },2000)
        }

    },[snackBarText])

    return (
        <>
            <section className={`absolute top-0 left-0 ${isOpen ? "translate-x-0" : "-translate-x-full"} w-full h-full bg-bg-canvas starting:-translate-x-full transition-transform duration-250 z-2`} onTransitionEnd={OnTransitionEndCallback}>
                <h2 className="sr-only">모임장 전용 메뉴</h2>
                <div className="relative flex justify-center items-center h-[48px] text-section bg-[#fff]">
                    <button data-ga-button="모임 설정 닫기" onClick={() => setIsOpen(false)} className="absolute top-1/2 left-[20px] -translate-y-1/2">
                        <SvgArrowLeft />
                    </button>
                    설정
                </div>
                <article className="flex flex-col items-center p-[24px_20px] bg-[#fff]">
                    <h2 className="order-2 flex items-center gap-[8px] mt-[20px] text-sub-title">
                        {me?.profile.nickname} <SvgPencil data-ga-button="닉네임 수정 열기" className="cursor-pointer" onClick={() => SetIsMenu("PROFILE")}/>
                    </h2>
                    <p className="order-3 mt-[4px] text-text-secondary text-body">
                        리더
                    </p>
                    <div className="order-1 inline-flex justify-center items-center size-[80px] text-text-secondary text-[2rem] font-bold bg-gray50 border border-border-default rounded-[12px] overflow-hidden">
                        {
                            me?.profile.photoUrl ? 
                            <img className="size-full" src={me?.profile.photoUrl} alt={`${me.profile.nickname} 프로필 이미지`}/>
                            : 
                            me?.profile.nickname[0] 
                        }
                    </div>
                </article>
                <article className="h-[calc(100%-264px)] mt-[10px] pt-[32px] px-[20px] bg-[#fff]">
                    <h2 className="mb-[16px] text-text-secondary text-label">
                        약속 관리
                    </h2>
                    <div className="flex flex-col items-start text-section space-y-[8px] [&>*]:h-[48px] [&>*]:leading-[48px]">
                        <button data-ga-button="약속 날짜 변경" onClick={() => SetIsMenu("SCHEDULE")}>약속 날짜 변경</button>
                        <button data-ga-button="약속 이름 변경" onClick={() => SetIsMenu("NAME")}>약속 이름 변경</button>
                        <Link data-ga-button="새 약속 만들기" to={`/space/room/${roomId}/${meetingId}/create`}>새 약속 만들기</Link>
                    </div>
                </article>

                { snackBarText && <SnackBar className="absolute bottom-[20px] z-99" icon={<SvgCircleCheckedBrandDefault/>} contents={snackBarText} /> }
            </section>

            { isMenu === "PROFILE" && <FormPatchProfile SetSnackBarText={SetSnackBarText} hideCallback={() => SetIsMenu("")} /> }
            { isMenu === "NAME" && <FormPatchMeetingName SetSnackBarText={SetSnackBarText} hideCallback={() => SetIsMenu("")}/> }
            { isMenu === "SCHEDULE" && <FormPatchMeetingSchedule SetSnackBarText={SetSnackBarText} hideCallback={() => SetIsMenu("")}/> }
        </>
    );
};
