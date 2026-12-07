import type { SVGProps } from "react";

export const SvgArrowRight = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="#171719"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M21.1364 12.636C21.4879 12.2846 21.4879 11.7147 21.1364 11.3633L14.1365 4.36321C13.785 4.01174 13.2151 4.01174 12.8637 4.36321C12.5122 4.71468 12.5122 5.28453 12.8637 5.636L18.3272 11.0997H3.50009C3.00304 11.0997 2.6001 11.5026 2.6001 11.9997C2.6001 12.4967 3.00304 12.8997 3.50009 12.8997H18.3272L12.8637 18.3633C12.5122 18.7147 12.5122 19.2846 12.8637 19.6361C13.2151 19.9875 13.785 19.9875 14.1365 19.636L21.1364 12.636Z"
                fillRule="evenodd"
                clipRule="evenodd"
                fill="inherit"
            />
        </svg>
    );
};
