import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "@/shared/ui/Label"
import { InputText } from "@/shared/ui/InputText"
import { Input } from "@/shared/ui/Input"

const meta = {
    title: "ui/FormField",
    parameters: {
        layout: "fullscreen",
    },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>


export const AllLines : Story = {
    name: "FormField",
    parameters: { controls: { disable: true } },
    render: () => (
        <div className="flex justify-center items-center w-dvw h-dvh bg-[#EFEFF1]">
            <ul className="space-y-[24px]">
                <li>
                    <Label required>타이틀</Label>
                    <Input className="mt-[12px] bg-bg-error"/>
                    <InputText text="도움말 메시지를 입력해 주세요." />
                </li>
                <li>
                    <Label required>타이틀</Label>
                    <Input className="mt-[12px] bg-bg-error"/>
                    <InputText errorText="도움말 메시지를 입력해 주세요." />
                </li>
            </ul>
        </div>
    ),
}
