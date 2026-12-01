import type { Meta, StoryObj } from "@storybook/react-vite"

import { SearchBar } from "@/shared/components/SearchBar"

const meta = {
    title: "ui/SearchBar",
    component: SearchBar,
    parameters: {
        layout: "centered",
    },
    args: {
        // children: (
        //     <>
        //         <SvgShape aria-hidden="true" className="[&_path]:fill-current" />
        //         버튼
        //         <SvgShape aria-hidden="true" className="[&_path]:fill-current" />
        //     </>
        // ),
        // disabled: false,
    },
    // argTypes: {
    //     children: { control: "text", description: "버튼에 표시할 내용" },
    //     disabled: { control: "boolean", description: "버튼 비활성화 여부" },
    // },
} satisfies Meta<typeof SearchBar>

export default meta

type STORY = StoryObj<typeof meta>;

export const AllStates: STORY = {
    name: "SearchBar",
    args : {
     defaultValue : "검색어를 입력해 주세요."
    },
    render: (args) => (
        <ul className="space-y-[32px]">
            <li>
                <SearchBar className="placeholder:text-secondary" placeholder={args.defaultValue as string} />
            </li>
            <li>
                <SearchBar className="placeholder:text-secondary"  />
            </li>
            <li>
                <SearchBar className="text-text-primary bg-bg-surface placeholder:text-secondary" 
                placeholder={args.defaultValue as string}
                defaultValue={args.defaultValue} />
            </li>
            <li>
                <SearchBar className="text-text-primary bg-bg-surface placeholder:text-secondary" placeholder={args.defaultValue as string}
                defaultValue={args.defaultValue} />
            </li>
        </ul>
    ),
}
