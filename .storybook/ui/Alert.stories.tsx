import type { Meta, StoryObj } from "@storybook/react-vite"

import { Alert } from "../../src/shared/ui/Alert"
const meta = {
    title: "ui/Alert",
    component : Alert,
    parameters: {
        layout: "fullscreen",
    },
    args : {
        title : "타이틀을 입력해주세요",
        contents : "본문 내용을 입력해주세요.",
        cancelBtnText : "버튼",
        submitBtnText : "버튼",
        cancenCallback : () => alert("대략 취소 버튼"),
        submitCallback : () => alert("대략 submit 버튼")
    }
} satisfies Meta

export default meta

export const AlertDocument : StoryObj<typeof meta> = {
    name : "Alert",
    render : (args) => (
        <div className="w-dvw h-dvh bg-[#797C8A]">
            
            <Alert title={args.title} contents={args.contents} cancelBtnText={args.cancelBtnText} submitBtnText={args.submitBtnText} cancenCallback={args.cancenCallback} submitCallback={args.submitCallback}/>
        </div>
    )
}