import type { Metadata } from 'next';
import { Inter, Fraunces, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import SmoothScroll from './components/SmoothScroll';
import Navigation from './components/Navigation';
import BackgroundScene from './components/three/BackgroundScene';

const inter = Inter({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700'],
    variable: '--font-inter',
    display: 'swap',
});

const fraunces = Fraunces({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700'],
    style: ['normal', 'italic'],
    variable: '--font-fraunces',
    display: 'swap',
});

const mono = JetBrains_Mono({
    subsets: ['latin'],
    weight: ['300', '400', '500'],
    variable: '--font-mono',
    display: 'swap',
});

export const metadata: Metadata = {
    metadataBase: new URL('https://memoona-akmal.vercel.app'),
    title: 'Memoona Akmal · AI Automation Engineer',
    description:
        'Memoona Akmal — AI Automation Engineer crafting intelligent workflows, custom AI agents and full-stack systems with n8n, Make, OpenAI, LangChain & AWS.',
    keywords: ['AI Engineer', 'Automation', 'n8n', 'Make.com', 'Zapier', 'LangChain', 'OpenAI', 'AWS', 'Python', 'Django'],
    authors: [{ name: 'Memoona Akmal' }],
    openGraph: {
        title: 'Memoona Akmal · AI Automation Engineer',
        description: 'Crafting intelligent automations that think.',
        type: 'website',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${inter.variable} ${fraunces.variable} ${mono.variable}`}>
            <body>
                <Loader />
                <Cursor />
                <SmoothScroll>
                    <BackgroundScene />
                    <div className="noise" />
                    <Navigation />
                    {children}
                </SmoothScroll>
            </body>
        </html>
    );
}
