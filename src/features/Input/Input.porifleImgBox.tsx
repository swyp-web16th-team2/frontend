import { useState } from "react"
import { useFormContext, useWatch } from "react-hook-form";

import { Input } from "@/shared/ui/Input";

export const InputProfileImgBox = () => {

    const { control, setValue } = useFormContext<FORM.SPACE_MY_PROFILE_ITEM>();

    const myNickname = useWatch({
        control,
        name : "myNickname"
    });

    const [ imgInfo, SetImgFile ] = useState<{src : string,alt : string} | null>(null);

    function OnChangeInputCallback(e : React.ChangeEvent<HTMLInputElement>) {
        const self = e.currentTarget;

        if(self.files && self.files[0]) {
            
            const file = self.files[0];

            SetImgFile({
                src : URL.createObjectURL(file) as string,
                alt : file.name
            });

            const formData = new FormData();

            formData.set("file", file);

            setValue("myProfileImg",formData, {
                shouldDirty : true
            });
        }
    }
    return (
        <>
            <div>
                <label className={`relative inline-flex justify-center items-center size-[80px] text-text-secondary text-[2rem] font-bold bg-gray50 border border-border-default rounded-[16px] overflow-hidden cursor-pointer`} htmlFor="inputProfileImg">
               
               {
                   imgInfo && <img className="absolute top-0 left-0 w-full h-full" src={imgInfo.src} alt={imgInfo.alt} />
               }
                {/* 
                    {
                        imgInfo ? <img className="absolute top-0 left-0 w-full h-full" src={imgInfo.src} alt={imgInfo.alt} /> : me?.profile.photoUrl && <img className="absolute top-0 left-0 w-full h-full" src={me?.profile.photoUrl} alt={`${me.profile.nickname} 프로필 이미지`} />
                    } */}
                    <span>{myNickname?.charAt(0)}</span>
                </label>
                <Input onChange={OnChangeInputCallback} id="inputProfileImg" type="file" accept="image/*" hidden />
            </div>
        </>
    )
}
