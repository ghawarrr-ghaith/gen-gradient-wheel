import React, { useId } from 'react';

interface PickerProps {
    colors: string[];
    shift?: number;
    className?: string;
}

const Picker: React.FC<PickerProps> = ({ colors, shift = 0, className }) => {
    const id = useId().replace(/:/g, ''); // Sanitize ID for SVG usage if needed, though React useId is usually fine but colons can be tricky in selectors sometimes.
    // Actually React useId returns :r1: etc.
    // In SVG url(#id), colons might need escaping or removal.
    // Let's strip colons just in case.

    const transformStyle = {
        transform: `rotate(${(shift * -360) % 360}deg)`
    };

    return (
        <div className={className}>
            <svg
                style={transformStyle}
                className="picker__svg"
                xmlns="http://www.w3.org/2000/svg"
                version="1.1"
                width="100%"
                height="100%"
                viewBox="-10 -10 220 220"
            >
                <defs>
                    <linearGradient id={`redyel-${id}`} gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor={colors[0]} />
                        <stop offset="100%" stopColor={colors[1]} />
                    </linearGradient>
                    <linearGradient id={`yelgre-${id}`} gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={colors[1]} />
                        <stop offset="100%" stopColor={colors[2]} />
                    </linearGradient>
                    <linearGradient id={`grecya-${id}`} gradientUnits="objectBoundingBox" x1="1" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={colors[2]} />
                        <stop offset="100%" stopColor={colors[3]} />
                    </linearGradient>
                    <linearGradient id={`cyablu-${id}`} gradientUnits="objectBoundingBox" x1="1" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor={colors[3]} />
                        <stop offset="100%" stopColor={colors[4]} />
                    </linearGradient>
                    <linearGradient id={`blumag-${id}`} gradientUnits="objectBoundingBox" x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor={colors[4]} />
                        <stop offset="100%" stopColor={colors[5]} />
                    </linearGradient>
                    <linearGradient id={`magred-${id}`} gradientUnits="objectBoundingBox" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0%" stopColor={colors[5]} />
                        <stop offset="100%" stopColor={colors[0]} />
                    </linearGradient>
                </defs>
                <ellipse className="ellipse" cx="100" cy="100" rx="100.95" ry="100.95" fill="none" stroke="#212121" />
                <g fill="none" transform="translate(100,100)">
                    <path d="M -1,-100 A 100,100 0 0,1 86.6,-50" stroke={`url(#redyel-${id})`} />
                    <path d="M 86,-51 A 100,100 0 0,1 86.6,50" stroke={`url(#yelgre-${id})`} />
                    <path d="M 87,49 A 100,100 0 0,1 0,100" stroke={`url(#grecya-${id})`} />
                    <path d="M 1,100 A 100,100 0 0,1 -86.6,50" stroke={`url(#cyablu-${id})`} />
                    <path d="M -86,51 A 100,100 0 0,1 -86.6,-50" stroke={`url(#blumag-${id})`} />
                    <path d="M -87,-49 A 100,100 0 0,1 0,-100" stroke={`url(#magred-${id})`} />
                </g>
            </svg>
        </div>
    );
};

export default Picker;
