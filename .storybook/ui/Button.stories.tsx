import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/shared/ui/Button"
import { SvgShape } from "@/shared/icon/svg.shape"

const meta = {
    title: "ui/Button",
    component: Button,
    parameters: {
        layout: "centered",
    },
    args: {
        children: (
            <>
                <SvgShape aria-hidden="true" className="[&_path]:fill-current" />
                버튼
                <SvgShape aria-hidden="true" className="[&_path]:fill-current" />
            </>
        ),
        disabled: false,
    },
    argTypes: {
        children: { control: "text", description: "버튼에 표시할 내용" },
        disabled: { control: "boolean", description: "버튼 비활성화 여부" },
    },
} satisfies Meta<typeof Button>

export default meta

type STORY = StoryObj<typeof meta>;

export const AllStates: STORY = {
    name: "Button",
    render: (args) => (
        <div className="[&>div]:space-y-[32px] [&>div]:space-x-[32px] [&_button]:w-[220px] [&_button]:gap-[8px]">
            <div>
                <Button className="text-text-on-brand bg-brand600" {...args} />
                <Button className="text-text-on-brand bg-brand700" {...args} />
                <Button className="text-text-on-brand bg-brand800" {...args} />
                <Button className="text-text-disabled bg-bg-disabled" {...args} disabled />
            </div>
            <div className="[&>div]:space-y-[32px] [&>div]:space-x-[32px] [&_button]:gap-[8px]">
                <Button className="text-text-primary border-border-default" {...args} />
                <Button className="text-text-primary bg-bg-canvas border-border-default" {...args} />
                <Button className="text-text-primary bg-gray100 border-border-default" {...args} />
                <Button className="text-text-disabled bg-bg-canvas border-border-default" {...args} disabled />
            </div>
            <div className="[&>div]:space-y-[32px] [&>div]:space-x-[32px] [&_button]:gap-[8px]">
                <Button className="text-text-primary border-none" {...args} />
                <Button className="text-text-primary border-none" {...args} />
                <Button className="text-text-secondary border-none" {...args} />
                <Button className="text-text-disabled border-none" {...args} disabled />
            </div>
        </div>
    ),
}
