'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function SectionDivider({ label }: { label?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const x = useTransform(scrollYProgress, [0, 1], ['-30%', '30%']);
    const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

    return (
        <div ref={ref} className="relative py-16 overflow-hidden">
            <motion.div
                style={{ x, rotate }}
                className="flex items-center justify-center gap-12 font-display italic text-[clamp(28px,5vw,68px)] whitespace-nowrap text-ink-mute/30"
            >
                <span>{label || 'memoona akmal'}</span>
                <span className="text-pink/30 not-italic">✦</span>
                <span>memoona akmal</span>
                <span className="text-violet/30 not-italic">✦</span>
                <span>memoona akmal</span>
                <span className="text-cyan/30 not-italic">✦</span>
                <span>memoona akmal</span>
            </motion.div>
        </div>
    );
}
