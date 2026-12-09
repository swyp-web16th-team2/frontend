import type { SVGProps } from "react";

export const SvgFace = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M52.5 30C52.5 42.4264 42.4264 52.5 30 52.5C17.5736 52.5 7.5 42.4264 7.5 30C7.5 17.5736 17.5736 7.5 30 7.5C42.4264 7.5 52.5 17.5736 52.5 30Z"
                stroke-width="4.5"
                stroke="#DADEE3"
            />
            <path
                d="M22.5 28.75C24.2259 28.75 25.625 27.3509 25.625 25.625C25.625 23.8991 24.2259 22.5 22.5 22.5C20.7741 22.5 19.375 23.8991 19.375 25.625C19.375 27.3509 20.7741 28.75 22.5 28.75Z"
                fill="#DADEE3"
            />
            <path
                d="M37.5 28.75C39.2259 28.75 40.625 27.3509 40.625 25.625C40.625 23.8991 39.2259 22.5 37.5 22.5C35.7741 22.5 34.375 23.8991 34.375 25.625C34.375 27.3509 35.7741 28.75 37.5 28.75Z"
                fill="#DADEE3"
            />
            <path
                d="M24.375 37.875H35.625"
                stroke-width="4.5"
                stroke-linecap="round"
                stroke="#DADEE3"
            />
        </svg>
    );
};
