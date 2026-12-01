import type { Meta, StoryObj } from "@storybook/react-vite"

import { TextField } from "@/shared/components/TextField"

const meta = {
    title: "ui/TextField",
    component: TextField,
    parameters: {
        layout: "centered",
    },
} satisfies Meta<typeof TextField>

export default meta

type STORY = StoryObj<typeof meta>;

export const AllStates: STORY = {
    name: "TextField",
    render: (args) => (
        <div className="space-y-[32px] ">
            <TextField placeholder="플레이스 홀더를 입력해 주세요" {...args} />
            <TextField className="border-border-focus" placeholder="플레이스 홀더를 입력해 주세요" {...args} />
            <TextField className="border-border-error" placeholder="플레이스 홀더를 입력해 주세요"   {...args} />
            <TextField disabled placeholder="플레이스 홀더를 입력해 주세요" className="" />
        </div>
    ),
}
