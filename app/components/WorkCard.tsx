'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export type WorkItemType = {
    size?: 'large' | 'small';
    tag: string;
    year: string;
    title: string;
    desc: string;
    stack: string[];
    image: string;
    accent: string; // e.g. 'pink', 'violet', 'cyan', 'gold'
    bg?: string;
};

const accentColors: Record<string, { glow: string; shadow: string; border: string }> = {
    pink:   { glow: 'rgba(255, 45, 135, 0.45)', shadow: 'rgba(255, 45, 135, 0.25)', border: 'rgba(255, 45, 135, 0.3)' },
    violet: { glow: 'rgba(168, 85, 247, 0.45)', shadow: 'rgba(168, 85, 247, 0.25)', border: 'rgba(168, 85, 247, 0.3)' },
    cyan:   { glow: 'rgba(34, 211, 238, 0.45)', shadow: 'rgba(34, 211, 238, 0.25)', border: 'rgba(34, 211, 238, 0.3)' },
    gold:   { glow: 'rgba(255, 214, 107, 0.45)', shadow: 'rgba(255, 214, 107, 0.25)', border: 'rgba(255, 214, 107, 0.3)' },
    magenta:{ glow: 'rgba(255, 93, 162, 0.45)', shadow: 'rgba(255, 93, 162, 0.25)', border: 'rgba(255, 93, 162, 0.3)' },
};

export default function WorkCard({ p, index }: { p: WorkItemType; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.15 });
    const [hovering, setHovering] = useState(false);
    const isLarge = p.size === 'large';
    const accent = accentColors[p.accent] || accentColors.pink;

    function handleMove(e: React.MouseEvent) {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (y - 0.5) * -14;
        const ry = (x - 0.5) * 14;
        card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(20px)`;

        // Parallax inner image
        const img = card.querySelector('.work-img') as HTMLElement;
        if (img) {
            const tx = (x - 0.5) * -20;
            const ty = (y - 0.5) * -20;
            img.style.transform = `translate3d(${tx}px, ${ty}px, 60px) scale(1.06)`;
        }
        // Glow follow
        const glow = card.querySelector('.work-glow') as HTMLElement;
        if (glow) {
            glow.style.left = `${x * 100}%`;
            glow.style.top = `${y * 100}%`;
        }
    }

    function handleLeave() {
        const card = cardRef.current;
        if (!card) return;
        card.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) translateZ(0)';
        const img = card.querySelector('.work-img') as HTMLElement;
        if (img) img.style.transform = 'translate3d(0, 0, 0) scale(1)';
        setHovering(false);
    }

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.06 }}
            className="group"
            style={{ perspective: 1500, willChange: 'transform, opacity' }}
        >
            <a
                href="#"
                data-cursor="view"
                data-cursor-label="View"
                onMouseMove={handleMove}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={handleLeave}
                className="block"
            >
                <div
                    ref={cardRef}
                    className="relative rounded-3xl overflow-hidden border border-white/[0.06] mb-5"
                    style={{
                        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s',
                        transformStyle: 'preserve-3d',
                        boxShadow: hovering ? `0 30px 80px -20px ${accent.shadow}, 0 0 0 1px ${accent.border}` : '0 10px 40px -20px rgba(0,0,0,0.5)',
                        background: p.bg || 'var(--bg-card)',
                    }}
                >
                    {/* Grid pattern background */}
                    <div className="absolute inset-0 grid-pattern opacity-20" style={{ transform: 'translateZ(0)' }} />

                    {/* Aspect ratio wrapper — uniform, height-capped */}
                    <div
                        className="relative aspect-[16/10] overflow-hidden"
                        style={{ maxHeight: 360 }}
                    >
                        {/* The screenshot */}
                        <div
                            className="work-img absolute inset-0 flex items-center justify-center p-3 md:p-5"
                            style={{ transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)', transformStyle: 'preserve-3d' }}
                        >
                            <div className="relative w-full h-full">
                                <Image
                                    src={p.image}
                                    alt={p.title}
                                    fill
                                    sizes="(min-width: 1024px) 700px, (min-width: 768px) 50vw, 100vw"
                                    className="object-contain rounded-xl"
                                />
                            </div>
                        </div>

                        {/* Decorative shapes — adapt per accent */}
                        <div
                            className="absolute -top-32 -right-32 w-80 h-80 rounded-full blur-3xl pointer-events-none"
                            style={{ background: accent.glow, opacity: 0.4 }}
                        />
                        <div
                            className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full blur-3xl pointer-events-none"
                            style={{ background: accent.glow, opacity: 0.25 }}
                        />

                        {/* Mouse-follow glow highlight */}
                        <div
                            className="work-glow absolute pointer-events-none rounded-full"
                            style={{
                                width: 300,
                                height: 300,
                                transform: 'translate(-50%, -50%)',
                                background: `radial-gradient(circle, ${accent.glow}, transparent 70%)`,
                                opacity: hovering ? 0.6 : 0,
                                transition: 'opacity 0.4s',
                                filter: 'blur(30px)',
                                mixBlendMode: 'screen',
                            }}
                        />

                        {/* Corner badge */}
                        <div
                            className="absolute top-4 right-4 glass rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.05em] text-ink flex items-center gap-1.5"
                            style={{ transform: 'translateZ(40px)' }}
                        >
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: accent.glow }} />
                            {p.tag}
                        </div>
                    </div>
                </div>

                {/* Info under card */}
                <div className="px-1">
                    <div className="flex items-center gap-3 mb-2.5 font-mono text-[10px] uppercase tracking-[0.05em] text-ink-mute">
                        <span>{p.year}</span>
                        <span>·</span>
                        <span style={{ color: accent.glow }}>{p.tag}</span>
                    </div>
                    <h3 className="font-display font-medium mb-2 tracking-[-0.02em] leading-[1.15] text-[18px] md:text-[22px]">
                        {p.title}
                    </h3>
                    <p className="text-ink-soft text-[13px] md:text-[14px] leading-relaxed mb-3 max-w-[560px]">{p.desc}</p>
                    <div className="flex flex-wrap gap-2 items-center">
                        {p.stack.map((s, i) => (
                            <span key={s} className="font-mono text-[10px] text-ink-mute uppercase tracking-[0.05em]">
                                {s}
                                {i < p.stack.length - 1 && <span className="ml-2 text-ink-mute">·</span>}
                            </span>
                        ))}
                    </div>
                </div>
            </a>
        </motion.div>
    );
}
