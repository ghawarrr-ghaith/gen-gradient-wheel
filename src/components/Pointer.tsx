import React from 'react';

interface PointerProps {
    position: number;
    color: string;
    className?: string;
}

const Pointer: React.FC<PointerProps> = ({ position, color, className }) => {
    return (
        <div className={`pointer ${className || ''}`} style={{ color: color }}>
            <div
                className="pointer__marker"
                style={{ transform: `translate(-50%,-50%) rotate(${position * 380}deg)` }}
            ></div>
        </div>
    );
};

export default Pointer;
