'use client';

import { useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function CountUp({ to, suffix = '+', duration = 1.5 }: { to: number; suffix?: string; duration?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const start = performance.now();
        const tick = (now: number) => {
            const t = Math.min((now - start) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(Math.floor(eased * to));
            if (t < 1) requestAnimationFrame(tick);
            else setDisplay(to);
        };
        requestAnimationFrame(tick);
    }, [inView, to, duration]);

    return (
        <span ref={ref}>
            {display}
            {suffix}
        </span>
    );
}
