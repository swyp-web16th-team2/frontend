import { twMerge } from "../util/twMerge";

export const LoadingSpinner = ({ className } : CLASS_APPEND_COMPONENT) => {
    return (
        <>
            <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={twMerge("relative animate-[peanut-spin_1s_linear_infinite]",className??"")}
            >
                <path
                    d="M30.5 16C30.5 24.0081 24.0081 30.5 16 30.5C7.99187 30.5 1.5 24.0081 1.5 16C1.5 7.99187 7.99187 1.5 16 1.5C24.0081 1.5 30.5 7.99187 30.5 16Z"
                    strokeWidth="3"
                    stroke="#DFEBFF"
                />
                <path
                    d="M16 1.5C19.8456 1.5 23.5338 3.02767 26.253 5.74695C28.9723 8.46623 30.5 12.1544 30.5 16C30.5 19.8456 28.9723 23.5338 26.253 26.253C23.5338 28.9723 19.8456 30.5 16 30.5"
                    strokeWidth="3"
                    strokeLinecap="round"
                    stroke="#2961E9"
                />
            </svg>
        </>
    );
};
