'use client';

import { FadeUp } from '../Reveal';
import CountUp from '../CountUp';

const stats = [
    { num: 3, suffix: '', label: 'AI Automation\ncohorts trained', desc: 'at Techticks · ongoing', featured: true },
    { num: 40, suffix: '+', label: 'Production\nworkflows', desc: 'shipped end-to-end' },
    { num: 100, suffix: '%', label: 'Upwork\nsuccess rate', desc: 'across all engagements' },
    { num: 4, suffix: '', label: 'Countries\nactive in', desc: 'US · UK · DE · AU' },
];

export default function StatsStrip() {
    return (
        <section className="relative py-20 md:py-28 px-6 md:px-8 border-y border-white/[0.06]">
            <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((s, i) => (
                        <FadeUp key={i} delay={i * 0.08}>
                            <div className="relative">
                                <div className="absolute -top-2 -left-2 w-16 h-16 rounded-full bg-pink/10 blur-2xl pointer-events-none" />
                                <div className="relative">
                                    <div className="font-display italic-grad font-medium text-[44px] md:text-[64px] leading-none mb-3 tracking-[-0.03em]">
                                        <CountUp to={s.num} suffix={s.suffix} duration={1.8} />
                                    </div>
                                    <div className="font-mono text-[11px] text-ink uppercase tracking-[0.05em] whitespace-pre-line leading-snug font-medium mb-1">
                                        {s.label}
                                    </div>
                                    <div className="text-[12px] text-ink-mute">{s.desc}</div>
                                </div>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
