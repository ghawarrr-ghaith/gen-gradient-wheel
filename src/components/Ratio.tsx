import React from 'react';

interface RatioProps {
    ratio: number;
    color: string;
    onChange: (val: number) => void;
}

const Ratio: React.FC<RatioProps> = ({ ratio, color, onChange }) => {
    return (
        <label style={{ color: color }} className="ratio">
            <strong className="ratio__label">Ratio</strong>
            <input
                className="ratio__range"
                type="range"
                value={ratio}
                onInput={(e) => onChange(parseFloat(e.currentTarget.value))}
                min={0}
                max={1}
                step="0.001"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onMouseUp={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
            />
        </label>
    );
};

export default Ratio;
