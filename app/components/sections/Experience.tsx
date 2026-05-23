'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SectionTitle, FadeUp } from '../Reveal';

const jobs = [
    {
        date: 'Jun 2025 — Present',
        title: 'AI Automation Engineer',
        company: 'Automyra AI',
        desc: 'Designing end-to-end AI workflows in n8n, Make & Zapier. Custom LangChain pipelines for document processing, full-stack Django apps, ML deployment & scalable infrastructure.',
    },
    {
        date: 'Dec 2024 — Present',
        title: 'Backend Developer',
        company: 'Distack Solutions',
        desc: 'Scalable Python/Django services. Integrated Zoom, Salesforce & Apify with OAuth flows. Modular architecture lifted maintainability by 40%. Built automated PDF reporting + Celery/Redis pipelines.',
    },
    {
        date: 'Apr 2023 — Present',
        title: 'Trainer & AI / Backend Engineer',
        company: 'Techticks',
        desc: 'Dual role: mentoring junior engineers on Python, n8n & AWS while shipping production AI automations. Built ML models on SageMaker, full-stack AWS deployments & the Hostyo Owner Portal.',
    },
    {
        date: 'Jan 2023',
        title: 'Python Developer Intern',
        company: 'Enigmatix Pvt Ltd',
        desc: 'Back-end services & data analysis. Improved code quality with Django Unit Test & Pytest. Connected frontend ↔ backend layers across Django, DRF, FastAPI & Flask.',
    },
];

export default function Experience() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <section id="experience" className="relative py-32 md:py-40 px-6 md:px-8">
            <div className="max-w-[1400px] mx-auto">
                <SectionTitle
                    num="04"
                    label="Journey"
                    words={[{ text: 'Where' }, { text: 'I\'ve' }, { text: 'built', italic: true }, { text: 'things.' }]}
                />

                <div ref={ref} className="relative max-w-[900px] mx-auto pl-10 md:pl-14">
                    <div className="absolute left-[7px] md:left-[11px] top-0 bottom-0 w-px bg-white/10">
                        <motion.div
                            style={{ height: lineHeight }}
                            className="w-full bg-gradient-to-b from-pink via-violet to-cyan"
                        />
                    </div>

                    {jobs.map((j, i) => (
                        <FadeUp key={i} delay={i * 0.08} className="relative pb-16 last:pb-0">
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
                                className="absolute left-[-40px] md:left-[-54px] top-2 w-4 h-4 md:w-5 md:h-5 rounded-full bg-bg border-2 border-pink shadow-[0_0_20px_var(--pink)]"
                            />

                            <div className="font-mono text-[12px] text-ink-soft uppercase tracking-[0.1em] mb-3">{j.date}</div>
                            <h3 className="font-display text-[22px] md:text-[26px] font-medium mb-1.5 tracking-[-0.02em]">{j.title}</h3>
                            <span className="inline-block text-magenta italic font-display text-[16px] mb-4">{j.company}</span>
                            <p className="text-ink-soft text-[15px] leading-relaxed max-w-[640px]">{j.desc}</p>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
