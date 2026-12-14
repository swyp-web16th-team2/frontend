import { useEffect, useState } from "react";

import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";

import { LayerHostSetting } from "@/widgets/Header/Header.SpaceRoom/layer/Layer.HostSetting";
import { FormPatchProfile } from "@/widgets/Form/Form.PatchProfile";
import { SnackBar } from "@/shared/ui/SnackBar";
import { SvgCircleCheckedBrandDefault } from "@/shared/icon/svg.circle.checked";

export const HeaderSpaceRoom = () => {

    const { me } = useMyProfileHook();

    const [ snackbarText, SetSnackbarText ] = useState("");

    const [ isHostLayer, SetIsHostLayer ] = useState(false);

    const [ isMemberLayer, SetIsMemberLayer ] = useState(false);

    function OnClickToggleLayer() {

        if(me?.profile.isHost) {
            SetIsHostLayer(!isHostLayer)
        }
        else {
            SetIsMemberLayer(!isMemberLayer)
        }

    }

    useEffect(() => {
        const timer = setTimeout(() => {
            SetSnackbarText("")
            clearTimeout(timer);
        },2000)
    },[snackbarText])

    return (
        <>
            <header className="flex justify-end items-center h-[48px]">
                <button onClick={OnClickToggleLayer} className="size-[40px] text-text-secondary text-body bg-gray50 border border-border-default rounded-[8px] overflow-hidden">
                    {
                        me?.profile.photoUrl ? <img className="size-full" src={me?.profile.photoUrl} alt={`${me?.profile.nickname} 프로필 이미지`} /> : me?.profile.nickname[0]
                    }
                </button>
            </header>

            { isHostLayer && <LayerHostSetting hideCallback={OnClickToggleLayer}/> }

            { isMemberLayer && <FormPatchProfile SetSnackBarText={SetSnackbarText} hideCallback={OnClickToggleLayer} /> }

            {
                snackbarText && <SnackBar icon={<SvgCircleCheckedBrandDefault/>} className="absolute bottom-[20px]" contents={snackbarText} />
            }
                    
        </>
    )
}