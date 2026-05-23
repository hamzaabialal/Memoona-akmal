'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
    const [progress, setProgress] = useState(0);
    const [done, setDone] = useState(false);

    useEffect(() => {
        const tick = setInterval(() => {
            setProgress((p) => {
                const next = p + Math.random() * 12 + 4;
                if (next >= 100) {
                    clearInterval(tick);
                    setTimeout(() => setDone(true), 500);
                    return 100;
                }
                return next;
            });
        }, 110);
        return () => clearInterval(tick);
    }, []);

    const letters = 'MEMOONA'.split('');

    return (
        <AnimatePresence>
            {!done && (
                <motion.div
                    initial={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 1, ease: [0.65, 0.05, 0.36, 1] }}
                    className="fixed inset-0 z-[10000] bg-bg grid place-items-center"
                >
                    <div className="w-[min(560px,80vw)] text-center">
                        <div className="font-display flex justify-center gap-[0.05em] mb-10 text-[clamp(32px,5.5vw,64px)] font-semibold tracking-[-0.04em] leading-none">
                            {letters.map((l, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ y: 60, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.05 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                    className={i % 2 === 0 ? 'italic-grad' : ''}
                                    style={i % 2 === 0 ? { fontStyle: 'italic' } : {}}
                                >
                                    {l}
                                </motion.span>
                            ))}
                        </div>
                        <div className="w-full h-px bg-white/10 mb-4 overflow-hidden">
                            <div
                                className="h-full bg-grad-1 transition-[width] duration-300 linear"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <div className="font-mono text-[11px] text-ink-mute tracking-[0.1em]">
                            {Math.floor(progress)}%
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
