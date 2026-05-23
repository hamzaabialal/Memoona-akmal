'use client';

import dynamic from 'next/dynamic';
import { SectionTitle, FadeUp } from '../Reveal';

const AboutScene = dynamic(() => import('../three/AboutScene'), { ssr: false });

export default function About() {
    return (
        <section id="about" className="relative py-32 md:py-40 px-6 md:px-8">
            <div className="max-w-[1400px] mx-auto">
                <SectionTitle
                    num="02"
                    label="About"
                    words={[
                        { text: 'A' },
                        { text: 'builder' },
                        { text: 'at' },
                        { text: 'the' },
                        { text: 'intersection', italic: true },
                        { text: 'of' },
                        { text: 'AI &' },
                        { text: 'engineering.' },
                    ]}
                />

                <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-start">
                    <FadeUp className="text-[16px] leading-relaxed text-ink-soft">
                        <p className="text-[19px] md:text-[22px] leading-[1.5] text-ink mb-8 font-light">
                            Hi, I'm <strong className="font-medium text-ink">Memoona</strong> — an AI Automation
                            Engineer with 3+ years designing workflows for startups across the{' '}
                            <em className="font-display italic text-magenta">USA, UK, Germany &amp; Australia</em>. I
                            turn chaotic processes into elegant, self-running systems.
                        </p>
                        <p className="mb-6">
                            I architect <strong className="font-medium text-ink">n8n, Make.com and Zapier</strong>{' '}
                            pipelines that connect CRMs, LLMs and data sources. I build{' '}
                            <strong className="font-medium text-ink">custom AI agents</strong> with OpenAI, LangChain
                            and Agno — agents with memory, tool-use and multi-step reasoning.
                        </p>
                        <p className="mb-10">
                            On the engineering side:{' '}
                            <strong className="font-medium text-ink">Python, Django, FastAPI</strong> backends
                            deployed on AWS (SageMaker, Comprehend, Textract, Lambda). I'm known for extracting
                            structured data from messy PDFs with{' '}
                            <em className="font-display italic text-magenta">100% accuracy</em>.
                        </p>

                        <div className="flex flex-wrap gap-2.5">
                            {['Remote-first', 'Production-grade', 'Async-friendly', 'Detail-obsessed', 'Test-driven'].map((p) => (
                                <span
                                    key={p}
                                    className="px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[13px] font-medium text-ink"
                                >
                                    {p}
                                </span>
                            ))}
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.2}>
                        <div className="lg:sticky lg:top-32 rounded-3xl overflow-hidden glass relative">
                            <div className="aspect-[0.85] relative">
                                <AboutScene />
                            </div>
                            <div className="p-6 border-t border-white/[0.06] bg-black/30 backdrop-blur space-y-3">
                                {[
                                    ['Based in', 'Pakistan · Remote'],
                                    ['Current role', 'AI Engineer @ Automyra'],
                                    ['Clients in', 'US · UK · DE · AU'],
                                    ['Specialty', 'Workflow Automation'],
                                ].map(([k, v]) => (
                                    <div key={k} className="flex justify-between items-center text-[13px]">
                                        <span className="text-ink-mute font-mono uppercase tracking-[0.05em] text-[10px]">{k}</span>
                                        <strong className="text-ink font-medium">{v}</strong>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </div>
        </section>
    );
}
