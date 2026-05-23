'use client';

import { SectionTitle } from '../Reveal';
import WorkCard, { WorkItemType } from '../WorkCard';

// Featured = the two most visually impressive wide n8n screenshots
const featured: WorkItemType[] = [
    {
        tag: 'AI Agent',
        year: '2025',
        title: 'Competitor Monitoring Agent',
        desc: 'Multi-agent brain that tracks competitor websites, pricing & content updates — synthesises weekly intel reports.',
        stack: ['n8n', 'OpenAI', 'LangChain', 'Apify', 'Multi-agent'],
        image: '/projects/competitor-monitoring.png',
        accent: 'pink',
        bg: 'linear-gradient(135deg, #2d0a1f 0%, #4a1135 100%)',
    },
    {
        tag: 'FinTech',
        year: '2025',
        title: 'MCA Application Workflow',
        desc: 'End-to-end Merchant Cash Advance processing — intake → underwriting → contract gen → funding.',
        stack: ['n8n', 'OpenAI', 'DocuSign', 'Webhooks'],
        image: '/projects/mca-workflow.png',
        accent: 'cyan',
        bg: 'linear-gradient(135deg, #0a1f2d 0%, #11354a 100%)',
    },
];

// More = every other project (incl. Hostyo, Centris, all Eric + William workflows)
const more: WorkItemType[] = [
    {
        tag: 'Product',
        year: '2025',
        title: 'Hostyo Owner Portal',
        desc: 'Property-management dashboard with Notion-as-backend, live reservation tracking & payouts.',
        stack: ['Next.js 15', 'TypeScript', 'Notion'],
        image: '/projects/hostyo.png',
        accent: 'violet',
        bg: 'linear-gradient(135deg, #1a0f2e 0%, #2d1b4e 100%)',
    },
    {
        tag: 'FinTech',
        year: '2025',
        title: 'Centris Financial Model Generator',
        desc: 'Auto-generates structured financial models from new Centris property rows into Google Sheets.',
        stack: ['n8n', 'Google Sheets', 'Centris API'],
        image: '/projects/centris-finmodel.jpg',
        accent: 'gold',
    },
    {
        tag: 'Lead Gen',
        year: '2025',
        title: 'LinkedIn Lead Gen & Outreach',
        desc: 'Automated LinkedIn lead generation paired with email outreach — AI-personalised at scale.',
        stack: ['n8n', 'LinkedIn', 'OpenAI'],
        image: '/projects/linkedin-leadgen.png',
        accent: 'pink',
    },
    {
        tag: 'Workflow',
        year: '2025',
        title: 'Contract Signed → Sheets',
        desc: 'Signed-contract trigger pipes structured deal data into the operations Google Sheet.',
        stack: ['n8n', 'DocuSign', 'Sheets'],
        image: '/projects/contract-signed.png',
        accent: 'cyan',
    },
    {
        tag: 'Workflow',
        year: '2025',
        title: 'Actum SFTP → Sheets & QuickBooks',
        desc: 'Pulls Actum CSV from SFTP, normalises rows, syncs to Sheets and QuickBooks for reconciliation.',
        stack: ['n8n', 'SFTP', 'QuickBooks'],
        image: '/projects/actum-sftp.png',
        accent: 'gold',
    },
    {
        tag: 'AI Scoring',
        year: '2025',
        title: 'Rabbit Lead Score V1',
        desc: 'AI-driven lead scoring with a feedback loop that learns from rep-marked outcomes.',
        stack: ['OpenAI', 'n8n', 'Postgres'],
        image: '/projects/rabbit-lead-score.png',
        accent: 'violet',
    },
    {
        tag: 'Outreach',
        year: '2025',
        title: 'UCC Filings LinkedIn Outreach',
        desc: 'Scrapes UCC filings, enriches contacts, triggers LinkedIn outreach to fresh business owners.',
        stack: ['Apify', 'n8n', 'LinkedIn'],
        image: '/projects/ucc-linkedin.png',
        accent: 'magenta',
    },
    {
        tag: 'AI Classifier',
        year: '2025',
        title: 'Rabbit Industry + Revenue Classifier',
        desc: 'Classifies leads by industry and estimated revenue bracket using firmographic data + LLM.',
        stack: ['OpenAI', 'n8n', 'Clearbit'],
        image: '/projects/rabbit-industry.png',
        accent: 'cyan',
    },
    {
        tag: 'Reminder',
        year: '2025',
        title: '15-Min Meeting Reminder',
        desc: 'Smart 15-minute meeting reminder with attendee context pulled from CRM.',
        stack: ['n8n', 'Slack', 'GCal'],
        image: '/projects/reminder-15min.png',
        accent: 'pink',
    },
    {
        tag: 'Reminder',
        year: '2025',
        title: '2-Min Meeting Reminder',
        desc: 'Last-mile ping sent 2 minutes before a meeting fires — Slack DM with the join link.',
        stack: ['n8n', 'Slack', 'GCal'],
        image: '/projects/reminder-2min.png',
        accent: 'violet',
    },
    {
        tag: 'Calendar',
        year: '2025',
        title: 'Auto Add Task to Calendar',
        desc: 'Captures tasks from any source (Slack, email, voice) and auto-schedules them based on capacity.',
        stack: ['n8n', 'GCal', 'OpenAI'],
        image: '/projects/calendar-task.png',
        accent: 'gold',
    },
    {
        tag: 'Bot',
        year: '2025',
        title: 'Simple LinkedIn Reply Bot',
        desc: 'Lightweight bot that drafts AI replies for incoming LinkedIn DMs — human reviews & sends.',
        stack: ['Unipile', 'OpenAI', 'n8n'],
        image: '/projects/linkedin-reply-bot.png',
        accent: 'cyan',
    },
    {
        tag: 'FinTech',
        year: '2025',
        title: 'AI Financial Model Builder',
        desc: 'Generates a new financial model from AI output — populates a templated workbook with derived numbers.',
        stack: ['OpenAI', 'Sheets API', 'Python'],
        image: '/projects/ai-finmodel.jpg',
        accent: 'magenta',
    },
    {
        tag: 'Utility',
        year: '2025',
        title: 'Slack File Downloader',
        desc: 'Downloads files of any mime type from Slack channels into structured Drive folders.',
        stack: ['Slack API', 'n8n', 'Drive'],
        image: '/projects/slack-downloader.jpg',
        accent: 'pink',
    },
    {
        tag: 'AI / Vision',
        year: '2024',
        title: 'Brain Tumor Detector',
        desc: 'Deep-learning web app classifying tumors from MRI scans using EfficientNet in a Django backend.',
        stack: ['Django', 'TensorFlow', 'EfficientNet'],
        image: '/projects/brain_tumor.jpg',
        accent: 'violet',
    },
    {
        tag: 'Data / Viz',
        year: '2024',
        title: 'Climate Change Prediction',
        desc: '50-year climate trend projections for global countries with interactive country selection.',
        stack: ['Python', 'Django', 'Charting'],
        image: '/projects/climate_change.jpg',
        accent: 'cyan',
    },
    {
        tag: 'Web App',
        year: '2024',
        title: 'GitHub Profile Explorer',
        desc: 'Modern responsive search app — explore profiles, repositories, followers via the GitHub API.',
        stack: ['Next.js 15', 'TypeScript', 'GitHub API'],
        image: '/projects/github_clone.png',
        accent: 'gold',
    },
];

export default function Work() {
    return (
        <section id="work" className="relative py-32 md:py-40 px-6 md:px-8">
            <div className="max-w-[1400px] mx-auto">
                <SectionTitle
                    num="05"
                    label="Selected work"
                    words={[{ text: 'Projects' }, { text: 'I\'m' }, { text: 'proud', italic: true }, { text: 'of shipping.' }]}
                />

                {/* Featured row — two best wide screenshots side by side */}
                <div className="grid md:grid-cols-2 gap-5 md:gap-6 mb-14 md:mb-16">
                    {featured.map((p, i) => (
                        <WorkCard key={p.title} p={p} index={i} />
                    ))}
                </div>

                {/* Section divider */}
                <div className="flex items-center gap-6 mb-10">
                    <div className="h-px flex-1 bg-white/[0.08]" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">More builds</span>
                    <div className="h-px flex-1 bg-white/[0.08]" />
                </div>

                {/* More work — uniform 3-col grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                    {more.map((p, i) => (
                        <WorkCard key={p.title} p={p} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
