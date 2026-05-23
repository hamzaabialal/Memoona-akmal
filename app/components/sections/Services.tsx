'use client';

import { SectionTitle, FadeUp } from '../Reveal';

const services = [
    { num: '01', title: 'AI Agent Development', desc: 'Custom OpenAI / LangChain / Agno agents with tools & memory.' },
    { num: '02', title: 'Workflow Automation', desc: 'n8n, Make & Zapier pipelines for any business process.' },
    { num: '03', title: 'CRM Integration', desc: 'HubSpot · Close · Salesforce · GHL — wired into anything.' },
    { num: '04', title: 'Backend Development', desc: 'Django / FastAPI services with clean architecture & tests.' },
    { num: '05', title: 'AWS Deployment & MLOps', desc: 'SageMaker · Lambda · S3 · Comprehend · Textract pipelines.' },
    { num: '06', title: 'PDF Data Extraction', desc: 'Structured JSON from messy documents with 100% accuracy.' },
    { num: '07', title: 'Multi-Channel Outreach', desc: 'LinkedIn + Email systems with AI-personalised messaging.' },
    { num: '08', title: 'Full-Stack Apps', desc: 'Next.js + headless backends shipped end-to-end.' },
];

export default function Services() {
    return (
        <section id="services" className="relative py-32 md:py-40 px-6 md:px-8">
            <div className="max-w-[1400px] mx-auto">
                <SectionTitle
                    num="06"
                    label="Services"
                    words={[{ text: 'What' }, { text: 'I' }, { text: 'can' }, { text: 'build', italic: true }, { text: 'for you.' }]}
                />

                <div className="border-t border-white/[0.08]">
                    {services.map((s, i) => (
                        <FadeUp key={s.num} delay={i * 0.04}>
                            <a
                                href="#contact"
                                data-cursor="hover"
                                className="service-row grid grid-cols-[60px_1fr_60px] md:grid-cols-[100px_1fr_1.5fr_60px] items-center gap-4 md:gap-8 px-4 py-8 md:py-10 border-b border-white/[0.08]"
                            >
                                <div className="font-mono text-[12px] text-ink-mute tracking-[0.1em] relative z-10">{s.num}</div>
                                <div className="font-display font-normal text-[22px] md:text-[34px] tracking-[-0.02em] leading-none relative z-10 group-hover:italic-grad transition-all">
                                    {s.title}
                                </div>
                                <div className="hidden md:block text-ink-soft text-[14px] relative z-10">{s.desc}</div>
                                <div className="text-2xl md:text-[32px] text-ink-soft text-right relative z-10 transition-all">
                                    →
                                </div>
                            </a>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
