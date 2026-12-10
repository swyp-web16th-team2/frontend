import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"
import { Button } from "@/shared/ui/Button";
import { useSpaceInqueryHook } from "@/entities/space/hooks/useSpaceInqueryHook";
import { useMeHook } from "@/entities/auth/hooks/useMeHook";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";

export const LayerMyTasteSave = () => {

    const { spaceInquery, RefetchSpaceImnquery } = useSpaceInqueryHook();

    const { navigation } = useNavigateHook();

    const { me } = useMeHook();

    async function OnClickMoveCallback() {

        // spaceInquery?.meeting.

        if(me?.profile.isHost) {
            navigation(`/space/voting/${spaceInquery?.spaceId}/wating`);
        }
        else {
            const { data } = await RefetchSpaceImnquery();

            if(data?.meeting.status === "VOTING") {
                navigation(`/space/voting/${spaceInquery?.spaceId}/entrance/${spaceInquery?.meeting.id}`);
            }
            else {
                navigation(`/space/voting/${spaceInquery?.spaceId}/wating`);
            }

        }
    }

    return (
        <>
            <section className="flex flex-col justify-center items-center w-full h-[calc(100dvh-80px)] text-center">
                <SvgCircleCheckedBrand className="inline-block size-[60px]"/>
                <h2 className="my-[24px_8px] text-text-primary text-title-b">취향을 저장했어요!</h2>
                <p className="text-text-secondary text-body">
                    다른 멤버들도 취향을 입력할 때까지 <br/>
                    잠시만 기다려주세요!
                </p>
            </section>        
            <div className="h-[80px] pt-[12px]">  
                <Button onClick={OnClickMoveCallback} className="w-full text-text-on-brand text-label bg-brand600">확인</Button>
            </div>
        </>

    )
}
