import { extendTailwindMerge } from "tailwind-merge"

export const twMerge = extendTailwindMerge({
    extend: {
        classGroups: {
            "font-size": [
                { text: ["title-b", "title-m", "sub-title", "section", "body", "label", "caption", "button-label"] },
            ],
        },
    },
})
