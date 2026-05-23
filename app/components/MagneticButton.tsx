'use client';

import { ReactNode, useRef } from 'react';

export default function MagneticButton({
    children,
    className = '',
    strength = 0.18,
    as: Tag = 'button',
    ...rest
}: {
    children: ReactNode;
    className?: string;
    strength?: number;
    as?: any;
    [key: string]: any;
}) {
    const ref = useRef<HTMLElement>(null);

    function handleMove(e: React.MouseEvent) {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
    }

    function handleLeave() {
        if (ref.current) ref.current.style.transform = 'translate(0, 0)';
    }

    return (
        <Tag
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className={className}
            style={{ transition: 'transform 0.5s cubic-bezier(0.65, 0.05, 0.36, 1)' }}
            {...rest}
        >
            {children}
        </Tag>
    );
}
