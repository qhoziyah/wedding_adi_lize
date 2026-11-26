'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Pembungkus satu "stage" - posisi scroll-nya dibaca navbar (lihat Landscape) */
export function Stage({ index, children, className = '', id }: { index: number; children: ReactNode; className?: string; id?: string }) {
    return (
        <section id={id} data-stage={index} className={`relative z-10 ${className}`}>
            {children}
        </section>
    );
}

/** Muncul perlahan dari bawah dengan sedikit blur */
export function Reveal({
    children,
    delay = 0,
    y = 34,
    className = '',
    once = true,
}: {
    children: ReactNode;
    delay?: number;
    y?: number;
    className?: string;
    once?: boolean;
}) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once, margin: '0px 0px -12% 0px' }}
            transition={{ duration: 1.1, delay, ease: [0.2, 0.8, 0.2, 1] }}
        >
            {children}
        </motion.div>
    );
}

export function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
    return (
        <Reveal className="text-center space-y-4">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="title-serif text-gold-gradient text-[2.6rem] leading-[1.05] md:text-6xl">{title}</h2>
            <Ukiran />
            {subtitle && <p className="mx-auto max-w-md text-sm leading-relaxed text-muted">{subtitle}</p>}
        </Reveal>
    );
}

const DRAW = { duration: 1.8, ease: [0.45, 0, 0.2, 1] } as const;

/** Siluet atap gonjong Rumah Gadang, bisa "tergambar" seperti goresan pena */
export function Gonjong({ className = '', draw = false }: { className?: string; draw?: boolean }) {
    const d = 'M6 4 Q8 24 16 24 Q24 24 26 14 Q28 22 40 22 Q52 22 54 14 Q56 24 64 24 Q72 24 74 4 M6 4 Q5 20 2 30 H78 Q75 20 74 4 M12 30 L14 42 H66 L68 30 M20 42 V52 M32 42 V52 M48 42 V52 M60 42 V52 M23 33 v6 M33 33 v6 M47 33 v6 M57 33 v6 M34 30 L40 24 L46 30';
    return (
        <svg viewBox="0 0 80 54" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <motion.path
                d={d}
                initial={{ pathLength: draw ? 0 : 1 }}
                animate={{ pathLength: 1 }}
                transition={draw ? { ...DRAW, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.4 } : undefined}
            />
        </svg>
    );
}

/** Pembatas ukiran: sulur kaluak paku simetris dengan gonjong kecil di tengah, tergambar saat terlihat */
export function Ukiran({ className = '' }: { className?: string }) {
    const side = 'M86 20 C70 20 62 8 48 8 C36 8 32 20 40 22 C46 23 46 15 41 16 M48 8 C30 8 22 26 6 20 M60 14 C56 26 66 30 70 24';
    return (
        <svg viewBox="0 0 220 36" className={`mx-auto w-56 text-[var(--gold)] ${className}`} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" aria-hidden>
            {[0, 1].map((i) => (
                <motion.path
                    key={i}
                    d={side}
                    transform={i ? 'translate(220 0) scale(-1 1)' : undefined}
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={DRAW}
                />
            ))}
            <motion.path
                d="M98 26 Q99 10 96 4 Q103 16 110 16 Q117 16 124 4 Q121 10 122 26Z"
                fill="currentColor"
                fillOpacity={0.18}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '110px 20px' }}
            />
            <circle cx="110" cy="31" r="1.6" fill="currentColor" />
        </svg>
    );
}
