'use client';

import { motion } from 'framer-motion';

export default function TrainerBadge() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-flex"
        >
            {/* Outer glow */}
            <div className="absolute inset-0 bg-grad-1 rounded-full blur-2xl opacity-40 animate-pulse" />

            {/* Pill */}
            <div className="relative flex items-center gap-3 md:gap-4 pl-2 pr-4 md:pr-6 py-2 rounded-full glass border-pink/30 overflow-hidden">
                {/* Animated shimmer overlay */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-60"
                    style={{
                        background: 'linear-gradient(120deg, transparent 30%, rgba(255,45,135,0.15) 50%, transparent 70%)',
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 3s linear infinite',
                    }}
                />

                {/* Icon — graduation cap with glow */}
                <div className="relative w-9 h-9 md:w-10 md:h-10 rounded-full bg-grad-1 grid place-items-center shrink-0 shadow-[0_0_20px_rgba(255,45,135,0.6)]">
                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-5 md:h-5">
                        <path
                            d="M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"
                            fill="#08060f"
                        />
                    </svg>
                </div>

                {/* Text */}
                <div className="relative flex items-center gap-2 md:gap-3 text-[11px] md:text-[12px]">
                    <span className="font-mono uppercase tracking-[0.15em] text-ink-soft hidden sm:inline">Instructor</span>
                    <span className="text-pink hidden sm:inline">·</span>
                    <span className="font-medium text-ink">
                        Conducted&nbsp;
                        <span className="font-display italic font-semibold italic-grad text-[15px] md:text-[18px]">3</span>
                        <span className="ml-1.5">batches of AI Automation course</span>
                    </span>
                </div>

                {/* Live dot */}
                <div className="relative live-dot ml-1 shrink-0" />
            </div>

            <style jsx>{`
                @keyframes shimmer {
                    0% {
                        background-position: 200% 0;
                    }
                    100% {
                        background-position: -200% 0;
                    }
                }
            `}</style>
        </motion.div>
    );
}
