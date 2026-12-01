import type { SVGProps } from "react";

export const SvgCheck = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M19.3859 6.8637C19.7374 7.21517 19.7374 7.78502 19.3859 8.13649L10.386 17.1364C10.0345 17.4879 9.46466 17.4879 9.11319 17.1364L4.61321 12.6364C4.26174 12.285 4.26174 11.7151 4.61321 11.3637C4.96468 11.0122 5.53453 11.0122 5.886 11.3637L9.74959 15.2273L18.1131 6.8637C18.4646 6.51223 19.0345 6.51223 19.3859 6.8637Z"
                fill="#2F2F2F"
            />
        </svg>
    );
};
