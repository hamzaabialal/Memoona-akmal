'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import CountUp from '../CountUp';
import TrainerBadge from '../TrainerBadge';

const HeroScene = dynamic(() => import('../three/HeroScene'), { ssr: false });

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen pt-32 pb-16 px-6 md:px-8 flex flex-col overflow-hidden">
            {/* 3D scene — offset to right, behind text, with vignette */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute -right-[10%] top-[5%] w-[70%] md:w-[55%] h-[80%] opacity-90">
                    <HeroScene />
                </div>
                {/* Vignette to darken text area */}
                <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-transparent md:from-bg md:via-bg/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40" />
            </div>

            <div className="relative z-[2] max-w-[1400px] mx-auto w-full flex-1 flex flex-col justify-between">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.15em] text-ink-soft mb-6"
                >
                    <span className="w-16 h-px bg-ink-soft" />
                    <span>Portfolio / 2026</span>
                    <span className="ml-auto hidden md:flex items-center gap-2">
                        <span className="live-dot" />
                        <span>Karachi · UTC+5</span>
                    </span>
                </motion.div>

                {/* AI Trainer highlight — visible above the fold */}
                <div className="mb-8">
                    <TrainerBadge />
                </div>

                {/* Hero title — letter-blur entrance (smoother than word-mask) */}
                <h1 className="font-display font-normal leading-[1.02] tracking-[-0.04em] text-[clamp(36px,6vw,96px)] mb-12">
                    {[
                        { line: 'Crafting' },
                        { line: 'intelligent', italic: true },
                        { line: 'automations' },
                        { line: ['that', 'think.'], italic: [false, true] },
                    ].map((row, ri) => (
                        <motion.span
                            key={ri}
                            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            transition={{
                                duration: 1,
                                ease: [0.22, 1, 0.36, 1],
                                delay: 0.35 + ri * 0.14,
                            }}
                            className="block"
                        >
                            {Array.isArray(row.line)
                                ? row.line.map((w, wi) => (
                                      <span
                                          key={wi}
                                          className={`inline-block ${
                                              Array.isArray(row.italic) && row.italic[wi]
                                                  ? 'italic-grad'
                                                  : wi === 0
                                                  ? 'text-[0.5em] align-middle mr-[0.3em] text-ink-soft'
                                                  : ''
                                          }`}
                                      >
                                          {w}
                                          {wi < row.line.length - 1 && ' '}
                                      </span>
                                  ))
                                : (
                                    <span className={`inline-block ${row.italic ? 'italic-grad' : ''}`}>
                                        {row.line}
                                    </span>
                                )}
                        </motion.span>
                    ))}
                </h1>

                <div className="mt-auto pt-12 grid lg:grid-cols-[1fr_auto] gap-12 items-end">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                        className="flex items-start gap-6 max-w-[560px]"
                    >
                        <div className="avatar-orb w-20 h-20 shrink-0 z-10">
                            <span className="relative z-10 font-display italic font-semibold text-2xl italic-grad">MA</span>
                        </div>
                        <div>
                            <p className="text-sm font-semibold mb-1 uppercase tracking-[0.05em]">Memoona Akmal</p>
                            <p className="text-[15px] text-ink-soft leading-relaxed">
                                AI Automation Engineer &amp; AI Agent Developer building production-grade workflows in
                                n8n, Make &amp; Zapier — powered by OpenAI, LangChain &amp; AWS.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.4 }}
                        className="flex gap-8 md:gap-12 flex-wrap"
                    >
                        {[
                            { num: 3, suffix: '', label: 'AI Cohorts\ntrained · Techticks', highlight: true },
                            { num: 40, suffix: '+', label: 'Workflows\nin production' },
                            { num: null, label: 'Upwork rating\n100% success', custom: '5.0★' },
                        ].map((s, i) => (
                            <div key={i}>
                                <div className="font-display italic font-medium text-[36px] md:text-[44px] leading-none italic-grad">
                                    {s.custom ? s.custom : <CountUp to={s.num as number} suffix={s.suffix as string} />}
                                </div>
                                <div className="font-mono text-[11px] text-ink-soft uppercase tracking-[0.05em] mt-2 whitespace-pre-line leading-snug">
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft"
                >
                    <span>Scroll</span>
                    <div className="w-px h-12 bg-gradient-to-b from-pink to-transparent relative overflow-hidden scroll-line" />
                </motion.div>
            </div>
        </section>
    );
}
