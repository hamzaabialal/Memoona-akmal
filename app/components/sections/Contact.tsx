'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '../MagneticButton';

const ContactScene = dynamic(() => import('../three/ContactScene'), { ssr: false });

export default function Contact() {
    const [time, setTime] = useState('--:--:-- PKT');

    useEffect(() => {
        const tick = () => {
            const now = new Date();
            const pkt = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Karachi' }));
            const hh = String(pkt.getHours()).padStart(2, '0');
            const mm = String(pkt.getMinutes()).padStart(2, '0');
            const ss = String(pkt.getSeconds()).padStart(2, '0');
            setTime(`${hh}:${mm}:${ss} PKT`);
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <section id="contact" className="relative pt-48 pb-0 text-center overflow-hidden">
            <div className="absolute inset-0">
                <ContactScene />
            </div>

            <div className="relative z-[2] px-6 md:px-8">
                <span className="section-num block text-center mx-auto border-0 mb-6">08 — Let's collaborate</span>

                <h2 className="font-display font-normal leading-[0.98] tracking-[-0.04em] text-[clamp(36px,6vw,90px)] mb-20">
                    {[{ t: 'Have a workflow' }, { t: 'worth automating?', italic: true }].map((row, i) => (
                        <motion.span
                            key={i}
                            initial={{ y: 60, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.15 }}
                            className={`block ${row.italic ? 'italic-grad' : ''}`}
                        >
                            {row.t}
                        </motion.span>
                    ))}
                </h2>

                <MagneticButton
                    as="a"
                    href="mailto:memoona.akmal@gmail.com"
                    data-cursor="hover"
                    className="inline-flex items-center gap-3 md:gap-5 px-6 md:px-9 py-4 md:py-5 rounded-full bg-grad-1 text-bg text-[15px] md:text-[18px] font-medium mb-24 shadow-[0_20px_60px_-20px_rgba(255,45,135,0.5)] hover:shadow-[0_30px_80px_-20px_rgba(255,45,135,0.7)]"
                >
                    <span>memoona.akmal@gmail.com</span>
                    <span className="grid place-items-center w-10 h-10 md:w-12 md:h-12 bg-bg text-ink rounded-full">
                        <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
                            <path d="M10 30L30 10M30 10H14M30 10V26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                </MagneticButton>

                <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto mb-20 text-left">
                    {[
                        ['Currently', 'Open to new projects'],
                        ['Based in', 'Pakistan · Remote worldwide'],
                        ['Response time', 'Under 12 hours'],
                    ].map(([k, v]) => (
                        <div key={k} className="bento-card">
                            <span className="block font-mono text-[11px] text-ink-mute uppercase tracking-[0.1em] mb-2">{k}</span>
                            <strong className="text-[15px] font-medium">{v}</strong>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center gap-8 md:gap-10 flex-wrap mb-20">
                    {['LinkedIn ↗', 'GitHub ↗', 'Upwork ↗', 'Resume ↗'].map((s) => (
                        <a
                            key={s}
                            href="#"
                            data-cursor="link"
                            className="font-display italic text-[18px] md:text-[22px] text-ink-soft hover:text-pink transition-colors"
                        >
                            {s}
                        </a>
                    ))}
                </div>
            </div>

            <footer className="relative z-[2] border-t border-white/[0.06] py-6 px-6 md:px-8">
                <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-3 font-mono text-[11px] text-ink-mute uppercase tracking-[0.1em]">
                    <span>© 2026 Memoona Akmal</span>
                    <span>Designed &amp; built from scratch</span>
                    <span className="text-ink-soft">{time}</span>
                </div>
            </footer>
        </section>
    );
}
