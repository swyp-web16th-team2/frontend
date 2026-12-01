import { useState } from "react"
import { useFormContext, useWatch } from "react-hook-form";

import { Input } from "@/shared/ui/Input";

export const InputProfileImgBox = ({ isEdit } : { isEdit : boolean }) => {

    const { control } = useFormContext<SPACE_MY_PROFILE_ITEM>();

    const [ imgInfo, SetImgFile ] = useState<{src : string,alt : string} | null>(null);

    const currentNickname = useWatch({
        control,
        name : "myNickname"
    })

    function OnChangeInputCallback(e : React.ChangeEvent<HTMLInputElement>) {
        const self = e.currentTarget;

        if(self.files && self.files[0]) {
            
            const file = self.files[0];

            SetImgFile({
                src : URL.createObjectURL(file) as string,
                alt : file.name
            })
        }
    }
    
    return (
        <>
            <div>
                <label className={`relative inline-flex justify-center items-center size-[80px] text-text-secondary text-[2rem] font-bold bg-gray50 border-border-default rounded-[16px] overflow-hidden${isEdit ? " cursor-pointer" : ""}`} htmlFor="inputProfileImg">
                    <span className="h-[48px]">{currentNickname[0]??""}</span>
                    {imgInfo && <img className="absolute top-0 left-0 w-full h-full object-cover" src={imgInfo.src} alt={imgInfo.alt} />}
                </label>
                <Input onChange={OnChangeInputCallback} id="inputProfileImg" type="file" disabled={!isEdit} hidden />
            </div>
        </>
    )
}
