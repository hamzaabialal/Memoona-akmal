'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

const links = [
    { num: '01', label: 'Work', href: '#work' },
    { num: '02', label: 'About', href: '#about' },
    { num: '03', label: 'Services', href: '#services' },
    { num: '04', label: 'Contact', href: '#contact' },
];

export default function Navigation() {
    const [hidden, setHidden] = useState(false);
    const lastY = useRef(0);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            if (y > 120 && y > lastY.current) setHidden(true);
            else setHidden(false);
            lastY.current = y;
        };
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: hidden ? -120 : 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.65, 0.05, 0.36, 1] }}
            className="fixed top-6 left-0 right-0 z-[100] grid grid-cols-[1fr_auto_1fr] items-center px-6 md:px-8"
        >
            <a href="#home" data-cursor="hover" className="flex items-center gap-3 font-mono text-sm font-medium lowercase">
                <span className="w-9 h-9 rounded-full bg-grad-1 grid place-items-center font-display font-bold text-bg text-lg italic">
                    M
                </span>
                <span className="hidden sm:inline">
                    memoona<i className="font-display text-ink-soft">.akmal</i>
                </span>
            </a>

            <ul className="hidden md:flex gap-2 glass rounded-full p-2 justify-self-center">
                {links.map((l) => (
                    <li key={l.href}>
                        <a
                            href={l.href}
                            data-cursor="link"
                            className="flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13px] font-medium text-ink-soft hover:text-ink hover:bg-white/5 transition-all"
                        >
                            <span className="font-mono text-[10px] text-ink-mute">{l.num}</span>
                            {l.label}
                        </a>
                    </li>
                ))}
            </ul>

            <a
                href="#contact"
                data-cursor="hover"
                className="justify-self-end flex items-center gap-2.5 px-4 py-2.5 rounded-full glass text-[12px] md:text-[13px] font-medium hover:border-pink/40 transition-all"
            >
                <span className="live-dot" />
                <span className="hidden sm:inline">Available for work</span>
                <span className="sm:hidden">Open</span>
            </a>
        </motion.nav>
    );
}
