import type { Meta, StoryObj } from "@storybook/react-vite"

import { SvgCircleCheckedBrand } from "@/shared/icon/svg.circle.checked"
import { SnackBar } from "@/shared/ui/SnackBar"


const meta = {
    title: "ui/SnackBar",
    component : SnackBar,
    parameters: {
        layout: "fullscreen",
    },
    args : {
        icon : <SvgCircleCheckedBrand/>,
        contents : "본문 내용을 입력해주세요.",
    }
} satisfies Meta

export default meta

export const SnackBarDocument : StoryObj<typeof meta> = {
    name : "SnackBar",
    render : (args) => (
        <div className="w-dvw h-dvh bg-[#797C8A]">
            
            <SnackBar className="" icon={args.icon} contents={args.contents} />
        </div>
    )
}