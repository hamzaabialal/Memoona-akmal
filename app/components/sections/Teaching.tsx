'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FadeUp } from '../Reveal';
import CountUp from '../CountUp';

const cohorts = [
    {
        name: 'Batch 01',
        date: '2024',
        title: 'Foundations of AI Automation',
        focus: 'n8n · OpenAI basics · Webhooks',
        students: 18,
        accent: 'pink',
        color: '#ff2d87',
    },
    {
        name: 'Batch 02',
        date: 'Early 2025',
        title: 'Production AI Agents',
        focus: 'LangChain · Agno · Memory & tools',
        students: 22,
        accent: 'violet',
        color: '#a855f7',
    },
    {
        name: 'Batch 03',
        date: 'Live now · 2026',
        title: 'AWS-Backed AI Systems',
        focus: 'SageMaker · Lambda · Production MLOps',
        students: 26,
        accent: 'cyan',
        color: '#22d3ee',
        live: true,
    },
];

export default function Teaching() {
    return (
        <section id="teaching" className="relative py-24 md:py-32 px-6 md:px-8 overflow-hidden">
            {/* Decorative background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-pink/10 blur-3xl" />
                <div className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full bg-violet/10 blur-3xl" />
            </div>

            <div className="max-w-[1400px] mx-auto relative">
                {/* Header */}
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start lg:items-end mb-16">
                    <div className="flex-1">
                        <FadeUp>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-grad-1 grid place-items-center shadow-[0_0_30px_rgba(255,45,135,0.5)]">
                                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                                        <path d="M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" fill="#08060f" />
                                    </svg>
                                </div>
                                <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-ink-soft">
                                    04.5 — Teaching &amp; Mentorship
                                </span>
                            </div>
                        </FadeUp>

                        <FadeUp delay={0.1}>
                            <h2 className="font-display font-normal leading-[1] tracking-[-0.03em] text-[clamp(28px,4.5vw,56px)] max-w-3xl">
                                I have conducted <span className="italic-grad">3 batches</span> of the AI Automation course as an <span className="italic-grad">instructor</span>.
                            </h2>
                        </FadeUp>

                        <FadeUp delay={0.2}>
                            <p className="text-ink-soft text-[15px] md:text-[17px] leading-relaxed mt-6 max-w-2xl">
                                Since 2024 I've led the in-house <strong className="text-ink font-medium">AI Automation course</strong> at{' '}
                                <strong className="text-ink font-medium">Techticks</strong> — as the lead instructor, I designed the curriculum and
                                mentored junior engineers on n8n, LangChain, AWS deployment and production AI patterns. Three full
                                batches conducted so far, each running 8–12 weeks of hands-on building.
                            </p>
                        </FadeUp>
                    </div>

                    {/* Big number */}
                    <FadeUp delay={0.3}>
                        <div className="text-right">
                            <div className="font-display italic-grad font-medium text-[80px] md:text-[110px] leading-none tracking-[-0.04em]">
                                <CountUp to={3} suffix="" />
                            </div>
                            <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-soft mt-2">
                                Batches<br />conducted as instructor
                            </div>
                        </div>
                    </FadeUp>
                </div>

                {/* Cohort cards */}
                <div className="grid md:grid-cols-3 gap-5 md:gap-6">
                    {cohorts.map((c, i) => (
                        <CohortCard key={c.name} c={c} i={i} />
                    ))}
                </div>

                {/* Bottom stats strip */}
                <FadeUp delay={0.4}>
                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 pt-12 border-t border-white/[0.08]">
                        {[
                            { num: 66, suffix: '+', label: 'Engineers mentored' },
                            { num: 24, suffix: '+', label: 'Weeks of curriculum' },
                            { num: 50, suffix: '+', label: 'Hands-on projects' },
                            { num: 100, suffix: '%', label: 'Cohort completion' },
                        ].map((s, i) => (
                            <div key={i}>
                                <div className="font-display italic font-medium text-[32px] md:text-[44px] leading-none italic-grad">
                                    <CountUp to={s.num} suffix={s.suffix} />
                                </div>
                                <div className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.05em] text-ink-soft mt-2">
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </FadeUp>
            </div>
        </section>
    );
}

function CohortCard({ c, i }: { c: typeof cohorts[number]; i: number }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.3 });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
            className="relative group"
        >
            <div
                className="bento-card h-full relative overflow-hidden transition-all hover:-translate-y-1"
                style={{
                    borderColor: c.live ? `${c.color}50` : undefined,
                    boxShadow: c.live ? `0 0 40px -10px ${c.color}30` : undefined,
                }}
            >
                {/* Decorative glow */}
                <div
                    className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl pointer-events-none opacity-30 group-hover:opacity-50 transition-opacity"
                    style={{ background: c.color }}
                />

                <div className="relative">
                    <div className="flex items-center justify-between mb-6">
                        <span
                            className="font-mono text-[11px] uppercase tracking-[0.15em]"
                            style={{ color: c.color }}
                        >
                            {c.name}
                        </span>
                        {c.live && (
                            <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.1em] text-ink">
                                <span className="live-dot" />
                                Live
                            </span>
                        )}
                    </div>

                    <h3 className="font-display text-[22px] md:text-[24px] font-medium leading-tight tracking-[-0.02em] mb-3">
                        {c.title}
                    </h3>

                    <p className="font-mono text-[11px] text-ink-soft uppercase tracking-[0.05em] mb-8">
                        {c.focus}
                    </p>

                    <div className="flex items-end justify-between pt-6 border-t border-dashed border-white/10">
                        <div>
                            <div
                                className="font-display italic font-semibold text-[36px] leading-none"
                                style={{ color: c.color }}
                            >
                                {c.students}
                            </div>
                            <div className="font-mono text-[10px] text-ink-soft uppercase tracking-[0.05em] mt-1">
                                Engineers
                            </div>
                        </div>
                        <span className="font-mono text-[11px] text-ink-mute">{c.date}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
