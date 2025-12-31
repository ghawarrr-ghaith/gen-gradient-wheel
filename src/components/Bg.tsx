import React, { useRef } from 'react';
import { CSSTransition } from 'react-transition-group';

interface BgProps {
    start: string;
    stop: string;
    scrolled: boolean;
}

const Bg: React.FC<BgProps> = ({ start, stop, scrolled }) => {
    const nodeRef = useRef(null);

    return (
        <div
            className="gradient"
            style={{
                color: start,
                background: `linear-gradient(${start}, ${stop})`
            }}
        >
            <CSSTransition
                in={!scrolled}
                timeout={300}
                classNames="pouf"
                unmountOnExit
                nodeRef={nodeRef}
            >
                <span ref={nodeRef} className="gradient__text">
                    <strong>scroll to change color shift</strong>
                </span>
            </CSSTransition>
        </div>
    );
};

export default Bg;
