import React from "react";

export function DownArrowIcon({ height = 24, color = "#0b5d4b", ...props }: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={height}
            height={height}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >

            <path d="m19 12-7 7-7-7" />
        </svg>
    );
}
