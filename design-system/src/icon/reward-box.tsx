type Props = {
    size?: number,
}

const RewardBox = ({ size = 32 }: Props) => {
    return (
        <svg
            viewBox="0 0 24 24"
            height={size}
            width={size}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <rect x="3" y="8" width="18" height="4" rx="1" />
            <path d="M5 12v9h14v-9" />
            <path d="M12 8v13" />
            <path d="M12 8H7.5a2.5 2.5 0 1 1 2.5-2.5L12 8Z" />
            <path d="M12 8h4.5A2.5 2.5 0 1 0 14 5.5L12 8Z" />
        </svg>
    )
}

export default RewardBox