import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                bg: '#08060f',
                'bg-soft': '#0e0a1d',
                'bg-card': '#110a22',
                ink: '#f5ecff',
                'ink-soft': '#b9aed6',
                'ink-mute': '#6e6190',
                pink: '#ff2d87',
                magenta: '#ff5da2',
                violet: '#a855f7',
                cyan: '#22d3ee',
                gold: '#ffd66b',
                cream: '#ffe4f1',
            },
            fontFamily: {
                display: ['var(--font-fraunces)', 'serif'],
                sans: ['var(--font-inter)', 'sans-serif'],
                mono: ['var(--font-mono)', 'monospace'],
            },
            backgroundImage: {
                'grad-1': 'linear-gradient(135deg, #ff2d87 0%, #a855f7 50%, #22d3ee 100%)',
                'grad-2': 'linear-gradient(135deg, #ff5da2 0%, #ffd66b 100%)',
            },
            animation: {
                'spin-slow': 'spin 8s linear infinite',
                'scroll-down': 'scrollDown 2s ease-in-out infinite',
                'marquee': 'marquee 40s linear infinite',
                'pulse-dot': 'pulseDot 2s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                scrollDown: {
                    '0%': { top: '-100%' },
                    '100%': { top: '100%' },
                },
                marquee: {
                    to: { transform: 'translateX(-50%)' },
                },
                pulseDot: {
                    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
                    '50%': { opacity: '0.5', transform: 'scale(0.8)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
            },
        },
    },
    plugins: [],
};

export default config;
