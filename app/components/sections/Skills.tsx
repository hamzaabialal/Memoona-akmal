'use client';

import { SectionTitle, FadeUp } from '../Reveal';
import TiltCard from '../TiltCard';

const skills = [
    {
        num: '01',
        title: 'AI & Agents',
        desc: 'Production agents with reasoning, memory and tool-use.',
        items: ['OpenAI · GPT-4o', 'LangChain', 'Agno', 'Whisper · HF', 'TensorFlow · PyTorch'],
    },
    {
        num: '02',
        title: 'Automation',
        desc: 'Multi-tool orchestration with bullet-proof error handling.',
        items: ['n8n', 'Make.com', 'Zapier', 'Webhooks · OAuth2', 'Celery · Redis'],
    },
    {
        num: '03',
        title: 'Backend',
        desc: 'Scalable APIs and services that ship fast and stay clean.',
        items: ['Python · Django', 'FastAPI · Flask', 'DRF · REST', 'PostgreSQL · SQL', 'Pytest · CI/CD'],
        featured: true,
    },
    {
        num: '04',
        title: 'Cloud & MLOps',
        desc: 'End-to-end AWS deployments with monitoring & observability.',
        items: ['SageMaker · Lambda', 'Comprehend · Textract', 'S3 · EC2 · ECS', 'API Gateway', 'Docker · CloudWatch'],
    },
    {
        num: '05',
        title: 'CRM & Outreach',
        desc: 'Connecting sales tools into living, breathing pipelines.',
        items: ['HubSpot · Close', 'Salesforce · GHL', 'Unipile · Dripify', 'Notion API', 'Apify · BS4'],
    },
    {
        num: '06',
        title: 'Frontend',
        desc: 'Clean, fast interfaces when the API alone won\'t cut it.',
        items: ['Next.js 15', 'TypeScript', 'React', 'Tailwind CSS', 'Framer Motion'],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="relative py-32 md:py-40 px-6 md:px-8 mesh-grad">
            <div className="max-w-[1400px] mx-auto">
                <SectionTitle
                    num="03"
                    label="Toolkit"
                    words={[{ text: 'The' }, { text: 'stack' }, { text: 'I' }, { text: 'orchestrate', italic: true }, { text: 'with.' }]}
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skills.map((s, i) => (
                        <FadeUp key={i} delay={i * 0.06}>
                            <TiltCard className={`skill-card ${s.featured ? 'bg-gradient-to-br from-pink/10 to-violet/5 border-pink/20' : ''}`}>
                                <div className="relative z-10">
                                    <div className="font-mono text-[12px] text-ink-mute mb-6 tracking-[0.1em]">/ {s.num}</div>
                                    <h3 className="font-display text-[26px] md:text-[30px] font-normal mb-3 tracking-[-0.02em]">{s.title}</h3>
                                    <p className="text-ink-soft text-[14px] mb-6 leading-relaxed">{s.desc}</p>
                                    <ul className="pt-6 border-t border-dashed border-white/10 space-y-2">
                                        {s.items.map((item) => (
                                            <li key={item} className="font-mono text-[12px] text-ink-soft pl-4 relative">
                                                <span className="absolute left-0 text-pink">→</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </TiltCard>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
