'use client';

export default function Marquee({
    items,
    speed = 40,
    reverse = false,
}: {
    items: string[];
    speed?: number;
    reverse?: boolean;
}) {
    const all = [...items, ...items];
    return (
        <div className="flex overflow-hidden">
            <div
                className="marquee-track font-display italic text-[clamp(28px,4vw,52px)] font-normal"
                style={{
                    animationDuration: `${speed}s`,
                    animationDirection: reverse ? 'reverse' : 'normal',
                }}
            >
                {all.map((item, i) => (
                    <span key={i} className="flex items-center gap-10">
                        <span className="text-ink">{item}</span>
                        <span className="text-pink not-italic text-[0.5em]">✦</span>
                    </span>
                ))}
            </div>
        </div>
    );
}
