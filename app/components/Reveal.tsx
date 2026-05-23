'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

export function RevealText({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });

    return (
        <span ref={ref} className={`reveal-line ${inView ? 'in-view' : ''} ${className}`}>
            <span style={{ transitionDelay: `${delay}s` }}>{children}</span>
        </span>
    );
}

export function FadeUp({
    children,
    className = '',
    delay = 0,
    y = 24,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
}) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.15, margin: '0px 0px -10% 0px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
            className={className}
            style={{ willChange: 'transform, opacity' }}
        >
            {children}
        </motion.div>
    );
}

export function SectionTitle({ words, num, label }: { words: { text: string; italic?: boolean; small?: boolean }[]; num: string; label: string }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.25, margin: '0px 0px -10% 0px' });

    return (
        <div className="mb-16 md:mb-20">
            <div className="mb-6">
                <span className="section-num">
                    {num} — {label}
                </span>
            </div>
            <motion.h2
                ref={ref}
                initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 30, filter: 'blur(6px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-normal leading-[1.02] tracking-[-0.03em] text-[clamp(28px,4.5vw,64px)] max-w-[1100px]"
                style={{ willChange: 'transform, opacity, filter' }}
            >
                {words.map((w, i) => (
                    <span
                        key={i}
                        className={`inline-block mr-[0.2em] ${w.italic ? 'italic-grad' : ''} ${w.small ? 'text-[0.5em] align-middle text-ink-soft mr-[0.3em]' : ''}`}
                    >
                        {w.text}
                    </span>
                ))}
            </motion.h2>
        </div>
    );
}
