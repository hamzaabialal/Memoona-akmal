'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SectionTitle, FadeUp } from '../Reveal';

const steps = [
    {
        num: '01',
        title: 'Discover',
        sub: 'Map the chaos',
        desc: 'I sit with your team, document every tool, every handoff, every spreadsheet. Find what bleeds time.',
        points: ['Stakeholder interviews', 'Process audit', 'Stack inventory', 'Bottleneck map'],
        color: 'from-pink/30 to-pink/5',
        accent: 'pink',
    },
    {
        num: '02',
        title: 'Design',
        sub: 'Architect the flow',
        desc: 'I sketch the new pipeline — which steps the AI owns, which the human reviews, where webhooks fire.',
        points: ['Workflow diagram', 'Schema design', 'AI prompt strategy', 'Error paths'],
        color: 'from-violet/30 to-violet/5',
        accent: 'violet',
    },
    {
        num: '03',
        title: 'Build',
        sub: 'Ship in increments',
        desc: 'Working software in week one. Every Friday you see something new. No big-bang reveals.',
        points: ['n8n / FastAPI build', 'CRM integrations', 'Unit + integration tests', 'Observability'],
        color: 'from-cyan/30 to-cyan/5',
        accent: 'cyan',
    },
    {
        num: '04',
        title: 'Handover',
        sub: 'Own it forever',
        desc: 'Docs, Loom walkthroughs, runbooks. Your team can fix, extend or kill any workflow without me.',
        points: ['Architecture docs', 'Video walkthroughs', 'Monitoring dashboards', '30-day support'],
        color: 'from-gold/30 to-gold/5',
        accent: 'gold',
    },
];

function StepCard({ s, i }: { s: typeof steps[number]; i: number }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.3 });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
            className="relative"
        >
            <div className={`bento-card h-full bg-gradient-to-br ${s.color}`}>
                <div className="flex items-start justify-between mb-8">
                    <span className="font-display italic-grad text-[56px] leading-none font-medium">{s.num}</span>
                    <div className="text-right">
                        <div className="font-mono text-[10px] text-ink-mute uppercase tracking-[0.1em]">STEP {parseInt(s.num)}/04</div>
                        <div className="font-mono text-[11px] text-ink-soft mt-1">{s.sub}</div>
                    </div>
                </div>
                <h3 className="font-display text-[26px] md:text-[30px] font-medium tracking-[-0.02em] mb-4">{s.title}</h3>
                <p className="text-ink-soft text-[15px] leading-relaxed mb-6">{s.desc}</p>
                <ul className="space-y-2 pt-6 border-t border-white/10">
                    {s.points.map((p) => (
                        <li key={p} className="font-mono text-[12px] text-ink-soft flex items-center gap-2">
                            <span className={`w-1 h-1 rounded-full bg-${s.accent}`} />
                            {p}
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
}

export default function Process() {
    return (
        <section className="relative py-32 md:py-40 px-6 md:px-8 mesh-grad">
            <div className="max-w-[1400px] mx-auto">
                <SectionTitle
                    num="06.5"
                    label="How I work"
                    words={[{ text: 'Four' }, { text: 'steps,' }, { text: 'zero', italic: true }, { text: 'surprises.' }]}
                />

                <div className="grid md:grid-cols-2 gap-6">
                    {steps.map((s, i) => (
                        <StepCard key={s.num} s={s} i={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
