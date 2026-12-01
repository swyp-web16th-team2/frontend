import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "../../src/shared/ui/Badge"

const meta = {
    title: "ui/Badge",
    component: Badge,
    parameters: {
        layout: "fullscreen",
    },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

const numberedLines = [
    [1, "bg-[#263c96]"],
    [2, "bg-[#3cb44a]"],
    [3, "bg-[#ef7c00]"],
    [4, "bg-[#299ad6]"],
    [5, "bg-[#8936e0]"],
    [6, "bg-[#ad4a00]"],
    [7, "bg-[#697215]"],
    [8, "bg-[#e6186c]"],
    [9, "bg-[#cba334]"],
] as const

const namedLines = [
    ["공", "bg-[#73b6e4]"],
    ["경", "bg-[#77c4a3]"],
    ["경", "bg-[#00ae82]"],
    ["수", "bg-[#eba900]"],
    ["신", "bg-[#a71e31]"],
    ["우", "bg-[#c7b800]"],
    ["신", "bg-[#4e65a3]"],
    ["G", "bg-[#925a89]"],
] as const

export const AllLines: Story = {
    name: "Badge",
    args: { contents: 1 },
    parameters: { controls: { disable: true } },
    render: () => (
        <div className="px-5 py-8">
            <h1 className="mb-12 text-4xl font-bold">Badge</h1>
            <div className="flex min-h-60 items-center justify-center rounded-xl bg-[#eeeef0] p-4">
                <div className="flex w-full max-w-[394px] flex-col gap-5 rounded-2xl border border-dashed border-[#d9dbe2] px-4 py-8 sm:px-8">
                    {[numberedLines, namedLines].map((lines, index) => (
                        <div className="flex flex-wrap gap-4" key={index === 0 ? "numbered" : "named"}>
                            {lines.map(([contents, color]) => (
                                <Badge
                                    key={color}
                                    contents={contents}
                                    className={`inline-flex size-5 items-center justify-center text-xs leading-none ${color}`}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    ),
}
