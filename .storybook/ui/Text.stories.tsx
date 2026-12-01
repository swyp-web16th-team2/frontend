import { useEffect, useRef, useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

const meta = {
    title: "Text",
    parameters: {
        layout: "fullscreen",
    },
} satisfies Meta

export default meta

const textStyles = [
    { label: "Title B", className: "text-title-b" },
    { label: "Title M", className: "text-title-m" },
    { label: "Sub Title", className: "text-sub-title" },
    { label: "Section", className: "text-section" },
    { label: "Body", className: "text-body" },
    { label: "Label", className: "text-label" },
    { label: "Caption", className: "text-caption" },
] as const

function TextSample({ label, className }: (typeof textStyles)[number]) {
    const sample = useRef<HTMLParagraphElement>(null)
    const [fontSize, setFontSize] = useState("")

    useEffect(() => {
        if (sample.current) {
            setFontSize(getComputedStyle(sample.current).fontSize)
        }
    }, [className])

    return (
        <li className="grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-x-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-x-8">
            <div>
                <h2 className="text-sm font-semibold">{label}</h2>
                <p className="mt-1 font-mono text-xs text-gray700">{fontSize}</p>
            </div>
            <p ref={sample} className={`break-keep ${className}`}>
                우리는 스페이스 단위로 모든 구성원의
                <br className="hidden sm:inline" /> 취향에 적합한 약속 장소를 찾아요
            </p>
        </li>
    )
}

export const Text: StoryObj<typeof meta> = {
    name: "Text",
    render: () => (
        <main className="bg-white px-6 py-8 text-text-primary sm:px-9">
            <h1 className="mb-12 text-3xl font-bold">Text
                <span className="ml-[10px] text-[0.8rem]">
                    Properties : SUIT-Variable
                </span>
            </h1>
            <ul className="space-y-8">
                {textStyles.map((style) => <TextSample key={style.className} {...style} />)}
            </ul>
        </main>
    ),
}
