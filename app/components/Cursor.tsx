'use client';

import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
    const wrapRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLDivElement>(null);
    const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
    const [mode, setMode] = useState<'' | 'hover' | 'link' | 'view'>('');

    useEffect(() => {
        const w = wrapRef.current;
        if (!w) return;

        const onMove = (e: MouseEvent) => {
            pos.current.tx = e.clientX;
            pos.current.ty = e.clientY;
        };

        const onOver = (e: MouseEvent) => {
            const target = (e.target as HTMLElement).closest('[data-cursor]');
            if (!target) {
                setMode('');
                if (labelRef.current) labelRef.current.textContent = '';
                return;
            }
            const m = target.getAttribute('data-cursor') as 'hover' | 'link' | 'view';
            setMode(m);
            if (m === 'view' && labelRef.current) {
                const customLabel = target.getAttribute('data-cursor-label');
                labelRef.current.textContent = customLabel || 'View';
            }
        };

        window.addEventListener('mousemove', onMove);
        document.addEventListener('mouseover', onOver);

        let raf = 0;
        const loop = () => {
            pos.current.x += (pos.current.tx - pos.current.x) * 0.22;
            pos.current.y += (pos.current.ty - pos.current.y) * 0.22;
            w.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
            raf = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            window.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseover', onOver);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div ref={wrapRef} className={`cursor-wrap ${mode}`}>
            <div className="cursor-dot" />
            <div className="cursor-ring" />
            <div ref={labelRef} className="cursor-label" />
        </div>
    );
}
