type Props = {
    size?: number;
    className?: string;
}

export function FacebookIcon({ size = 36, className = "" }: Props) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            className={className}
            aria-hidden="true"
        >
            <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.026 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.414c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.953H15.83c-1.49 0-1.955.931-1.955 1.887v2.28h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.1 24 12.073z" />
        </svg>
    );
}