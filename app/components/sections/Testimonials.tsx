'use client';

import { SectionTitle, FadeUp } from '../Reveal';

const testimonials = [
    {
        text: 'Memoona is an excellent full-stack engineer with deep expertise in backend systems and automation. She helped us build complex n8n workflows and integrate multiple APIs — logic that actually works in production.',
        client: 'Full-Stack Engagement',
        meta: 'Upwork · $1,545',
    },
    {
        text: 'BEST SERVICE — HIGHLY RECOMMENDED. The Revolut Business & Notion integration she built has been running flawlessly for months.',
        client: 'n8n Workflow',
        meta: 'Upwork · $500',
    },
    {
        text: 'Memoona was great. Knowledgeable and worked hard to get it right. She helped us scrape hundreds of emails and import them into HubSpot cleanly. Highly recommended.',
        client: 'HubSpot Importer',
        meta: 'Upwork · $375',
    },
    {
        text: 'Great experience. Very responsive and consistently quick turnaround. Memoona is reliable and easy to work with — exactly what you want in an engineer.',
        client: 'n8n Debugging',
        meta: 'Upwork · $100',
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="relative py-32 md:py-40 px-6 md:px-8">
            <div className="max-w-[1400px] mx-auto">
                <SectionTitle
                    num="07"
                    label="Reviews"
                    words={[{ text: 'Words' }, { text: 'from' }, { text: 'clients.', italic: true }]}
                />

                <div className="grid md:grid-cols-2 gap-6">
                    {testimonials.map((t, i) => (
                        <FadeUp key={i} delay={i * 0.08}>
                            <div className="bento-card hover:-translate-y-2 transition-transform">
                                <div className="text-gold tracking-[4px] text-lg mb-6">★★★★★</div>
                                <p className="font-display text-[17px] md:text-[18px] font-normal leading-[1.5] mb-8 tracking-[-0.01em]">
                                    {t.text}
                                </p>
                                <div className="flex justify-between items-center pt-6 border-t border-dashed border-white/10">
                                    <strong className="font-medium text-[14px]">{t.client}</strong>
                                    <span className="font-mono text-[11px] text-ink-mute uppercase tracking-[0.05em]">{t.meta}</span>
                                </div>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
