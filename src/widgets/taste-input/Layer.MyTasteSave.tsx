import { Button } from "@/shared/ui/Button";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";

import character from "@/assets/character-checked.png"

export const LayerMyTasteSave = () => {

    const { spaceInquery, RefetchSpaceImnquery } = useSpaceInqueryHook();

    const { navigation } = useNavigateHook();

    const { me } = useMyProfileHook();

    

    async function OnClickMoveCallback() {

        /** 모임장인 경우 대기방으로 이동 */
        if(me?.profile.isHost) {
            navigation(`/space/voting/${spaceInquery?.spaceId}/wating`);
        }
        /** 모임원 */
        else {
            const { data } = await RefetchSpaceImnquery();

            /** 취향 수집 완료 */
            if(data?.meeting.status === "VOTING") {
                navigation(`/space/voting/${spaceInquery?.spaceId}/entrance/${spaceInquery?.meeting.id}`);
            }
            /** 취향 수집중 */
            else {
                navigation(`/space/voting/${spaceInquery?.spaceId}/wating`);
            }

        }
    }

    return (
        <>
            <section className="flex flex-col justify-center items-center w-full h-[calc(100dvh-80px)] text-center">
                
                {/* <SvgCircleCheckedBrand className="inline-block size-[60px]"/> */}
                <img className="w-[160px] h-[120px]" src={character} alt="취향 저장 이미지" />
                <h2 className="my-[24px_8px] text-text-primary text-title-b">취향을 저장했어요!</h2>
                <p className="text-text-secondary text-body">
                    다른 멤버들도 취향을 입력할 때까지 <br/>
                    잠시만 기다려주세요!
                </p>
            </section>        
            <div className="h-[80px] pt-[12px]">  
                <Button data-ga-button="취향 저장 확인" onClick={OnClickMoveCallback} className="w-full text-text-on-brand text-label bg-brand600">확인</Button>
            </div>
        </>

    )
}
