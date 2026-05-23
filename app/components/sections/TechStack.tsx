'use client';

import { FadeUp } from '../Reveal';

const stacks = [
    { name: 'Python', emoji: '🐍', cat: 'Lang' },
    { name: 'TypeScript', emoji: 'TS', cat: 'Lang' },
    { name: 'n8n', emoji: '⚡', cat: 'Auto' },
    { name: 'Make.com', emoji: 'M', cat: 'Auto' },
    { name: 'Zapier', emoji: 'Z', cat: 'Auto' },
    { name: 'OpenAI', emoji: '✦', cat: 'AI' },
    { name: 'LangChain', emoji: '🔗', cat: 'AI' },
    { name: 'Agno', emoji: 'A', cat: 'AI' },
    { name: 'Django', emoji: 'Dj', cat: 'BE' },
    { name: 'FastAPI', emoji: '⚡', cat: 'BE' },
    { name: 'Next.js', emoji: 'N', cat: 'FE' },
    { name: 'React', emoji: '⚛', cat: 'FE' },
    { name: 'Tailwind', emoji: '~', cat: 'FE' },
    { name: 'AWS', emoji: '☁', cat: 'Cloud' },
    { name: 'Docker', emoji: '🐳', cat: 'Cloud' },
    { name: 'PostgreSQL', emoji: 'Pg', cat: 'DB' },
    { name: 'Redis', emoji: 'R', cat: 'DB' },
    { name: 'Notion', emoji: 'N', cat: 'CRM' },
    { name: 'HubSpot', emoji: 'H', cat: 'CRM' },
    { name: 'Close', emoji: 'C', cat: 'CRM' },
    { name: 'Salesforce', emoji: 'S', cat: 'CRM' },
    { name: 'Git', emoji: 'G', cat: 'Tool' },
];

const categoryColors: Record<string, string> = {
    Lang: 'from-pink/20 to-pink/5',
    Auto: 'from-violet/20 to-violet/5',
    AI: 'from-cyan/20 to-cyan/5',
    BE: 'from-gold/20 to-gold/5',
    FE: 'from-magenta/20 to-magenta/5',
    Cloud: 'from-pink/20 to-violet/5',
    DB: 'from-cyan/20 to-pink/5',
    CRM: 'from-violet/20 to-cyan/5',
    Tool: 'from-gold/20 to-pink/5',
};

export default function TechStack() {
    return (
        <section className="relative py-24 md:py-32 px-6 md:px-8">
            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="section-num">04.5 — Toolbelt</span>
                        <h3 className="font-display text-[28px] md:text-[40px] font-normal leading-[1] tracking-[-0.02em] mt-6 max-w-2xl">
                            <span>22 tools, </span>
                            <span className="italic-grad">one workflow.</span>
                        </h3>
                    </div>
                    <p className="text-ink-soft max-w-md text-[15px] leading-relaxed">
                        I don't pick a stack — I pick the right tool for the job. Here's what's in heavy rotation.
                    </p>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 md:gap-4">
                    {stacks.map((t, i) => (
                        <FadeUp key={t.name} delay={(i % 8) * 0.04}>
                            <div className={`tech-card bg-gradient-to-br ${categoryColors[t.cat] || ''}`} data-cursor="hover">
                                <div className="font-display italic-grad text-2xl md:text-3xl mb-2 leading-none font-semibold">
                                    {t.emoji}
                                </div>
                                <div className="font-mono text-[10px] text-ink-soft uppercase tracking-[0.05em] mb-1">{t.cat}</div>
                                <div className="text-[13px] font-medium">{t.name}</div>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
