'use client';

import Marquee from './Marquee';

const stack = [
    'n8n', 'OpenAI', 'LangChain', 'AWS SageMaker', 'Django', 'FastAPI',
    'Make.com', 'HubSpot', 'Zapier', 'Next.js', 'Notion', 'PostgreSQL',
];

const services = [
    'Build AI agents', 'Wire up CRMs', 'Automate outreach', 'Extract PDF data',
    'Deploy to AWS', 'Ship Django APIs', 'n8n workflows', 'Process automation',
];

export default function MarqueeStrip({ kind = 'stack' }: { kind?: 'stack' | 'services' }) {
    const items = kind === 'stack' ? stack : services;
    return (
        <section className="py-10 border-y border-white/[0.06] bg-white/[0.01] overflow-hidden">
            <Marquee items={items} speed={kind === 'stack' ? 40 : 50} reverse={kind === 'services'} />
        </section>
    );
}
