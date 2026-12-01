import { useEffect, useRef, useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

const meta = {
    title: "Color",
    parameters: {
        layout: "fullscreen",
    },
} satisfies Meta

export default meta

const sections = [
    {
        title: "Primitives",
        rows: [
            [
                ["White", "bg-white"],
                ["Block", "bg-block"],
            ],
            [
                ["Gray 50", "bg-gray50"],
                ["Gray 100", "bg-gray100"],
                ["Gray 200", "bg-gray200"],
                ["Gray 400", "bg-gray400"],
                ["Gray 500", "bg-gray500"],
                ["Gray 600", "bg-gray600"],
                ["Gray 700", "bg-gray700"],
                ["Gray 900", "bg-gray900"],
            ],
            [
                ["Brand 50", "bg-brand50"],
                ["Brand 100", "bg-brand100"],
                ["Brand 200", "bg-brand200"],
                ["Brand 600", "bg-brand600"],
                ["Brand 700", "bg-brand700"],
                ["Brand 800", "bg-brand800"],
            ],
            [
                ["Red 50", "bg-red50"],
                ["Red 700", "bg-red700"],
            ],
        ],
    },
    {
        title: "Bg",
        rows: [[
            ["Canvas", "bg-bg-canvas"],
            ["Surface", "bg-bg-surface"],
            ["Subtle", "bg-bg-subtle"],
            ["Selected", "bg-bg-selected"],
            ["Disabled", "bg-bg-disabled"],
            ["Error", "bg-bg-error"],
        ]],
    },
    {
        title: "Text",
        rows: [[
            ["Primary", "bg-text-primary"],
            ["Secondary", "bg-text-secondary"],
            ["On Brand", "bg-text-on-brand"],
            ["Brand", "bg-text-brand"],
            ["Disabled", "bg-text-disabled"],
            ["Error", "bg-text-error"],
        ]],
    },
    {
        title: "Border",
        rows: [[
            ["Default", "bg-border-default"],
            ["Strong", "bg-border-strong"],
            ["Focus", "bg-border-focus"],
            ["Error", "bg-border-error"],
            ["Brand", "bg-border-brand"],
        ]],
    },
] as const

function ColorSwatch({ label, background }: { label: string; background: string }) {
    const swatch = useRef<HTMLDivElement>(null)
    const [hex, setHex] = useState("")

    useEffect(() => {
        const element = swatch.current
        if (!element) return

        const token = `--color-${background.slice(3)}`
        setHex(getComputedStyle(element).getPropertyValue(token).trim().toUpperCase())
    }, [background])

    return (
        <li className="w-28">
            <div
                ref={swatch}
                aria-hidden="true"
                className={`h-[76px] border border-black/5 ${background}`}
            />
            <div className="mt-2 text-sm font-semibold">{label}</div>
            <div className="font-mono text-xs text-gray700">{hex}</div>
        </li>
    )
}
 
function ColorPalette() {
    return (
        <main className="space-y-8 bg-white px-6 py-8 text-text-primary sm:px-9">
            {sections.map(({ title, rows }) => (
                <section key={title} className="first:mb-12 first:border-b first:border-border-default first:pb-12">
                    <h2 className="mb-4 text-lg font-semibold">Color / {title}</h2>
                    <div className="space-y-6">
                        {rows.map((row) => (
                            <ul key={row[0][1]} className="flex flex-wrap gap-x-7 gap-y-5">
                                {row.map(([label, background]) => (
                                    <ColorSwatch key={background} label={label} background={background} />
                                ))}
                            </ul>
                        ))}
                    </div>
                </section>
            ))}
        </main>
    )
}

export const Color: StoryObj<typeof meta> = {
    name: "Color",
    render: () => <ColorPalette />,
}
