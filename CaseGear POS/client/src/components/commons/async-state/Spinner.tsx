import type {ReactElement} from "react";
import './style.css';

interface SpinnerProps {
    size?: number | string;
    color?: string;
    thickness?: number;
    label?: string;
    className?: string;
}

export default function Spinner({
    size=32,
    color='var(--color-primary)',
    thickness=3,
    label='Loading...',
    className=''
}: SpinnerProps): ReactElement {
    const dimension = typeof size === 'number' ? `${size}px` : size;

    return (
        <div
            role="status"
            aria-label={label}
            className={`spinner-wrapper ${className}`.trim()}
        >
            <svg
                className="spinner-svg"
                width={dimension}
                height={dimension}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Background track */}
                <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke={color}
                    strokeWidth={thickness}
                    strokeOpacity="0.2"
                />
                {/* Active spinning arc */}
                <path
                    d="M12 2C6.47715 2 2 6.47715 2 12"
                    stroke={color}
                    strokeWidth={thickness}
                    strokeLinecap="round"
                />
            </svg>
            <span className="spinner-sr-only">{label}</span>
        </div>
    );
}