'use client';

import { ReactNode, useRef } from 'react';

export default function TiltCard({ children, className = '', max = 10 }: { children: ReactNode; className?: string; max?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const glow = useRef<HTMLDivElement>(null);

    function handleMove(e: React.MouseEvent) {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const rx = ((y / r.height) - 0.5) * -max;
        const ry = ((x / r.width) - 0.5) * max;
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        if (glow.current) {
            glow.current.style.left = `${x}px`;
            glow.current.style.top = `${y}px`;
        }
    }

    function handleLeave() {
        if (ref.current) ref.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    }

    return (
        <div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className={`tilt-card ${className}`}
            style={{ transition: 'transform 0.4s cubic-bezier(0.65, 0.05, 0.36, 1)' }}
        >
            <div ref={glow} className="tilt-glow" />
            {children}
        </div>
    );
}
