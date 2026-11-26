'use client';

import { motion } from 'framer-motion';

/**
 * Jam Gadang (Bukittinggi) dalam gaya garis ukiran emas:
 * atap gonjong bertingkat, empat muka jam, badan menara berjendela, kaki berundak.
 * Garis "tergambar" saat terlihat, jarum jam berputar pelan.
 */
const DRAW = { duration: 2.2, ease: [0.45, 0, 0.2, 1] } as const;

const LINES = [
    // atap gonjong puncak
    'M28 30 Q30 14 26 6 Q33 16 40 16 Q47 16 54 6 Q50 14 52 30 Z',
    'M40 16 V2',
    // atap gonjong bawah (lebih lebar)
    'M20 44 Q22 30 16 22 Q26 32 40 32 Q54 32 64 22 Q58 30 60 44 Z',
    // rumah jam
    'M24 44 H56 V82 H24 Z',
    'M22 82 H58',
    // badan menara
    'M26 82 V150 M54 82 V150',
    'M26 100 H54 M26 124 H54',
    // jendela lengkung
    'M34 96 V88 Q40 82 46 88 V96',
    'M34 120 V110 Q40 104 46 110 V120',
    'M34 144 V134 Q40 128 46 134 V144',
    // kaki berundak
    'M20 150 H60 V158 H20 Z',
    'M14 158 H66 V166 H14 Z',
    'M8 166 H72',
];

export default function JamGadang({ className = '' }: { className?: string }) {
    return (
        <svg viewBox="0 0 80 170" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {LINES.map((d, i) => (
                <motion.path
                    key={i}
                    d={d}
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ ...DRAW, delay: i * 0.08 }}
                />
            ))}
            {/* atap berisi tipis agar tampak timbul */}
            <path d="M28 30 Q30 14 26 6 Q33 16 40 16 Q47 16 54 6 Q50 14 52 30 Z M20 44 Q22 30 16 22 Q26 32 40 32 Q54 32 64 22 Q58 30 60 44 Z" fill="currentColor" fillOpacity="0.14" stroke="none" />
            {/* muka jam */}
            <circle cx="40" cy="62" r="12" fill="#fbf1dc" fillOpacity="0.92" />
            <circle cx="40" cy="62" r="12" />
            <circle cx="40" cy="62" r="9.5" strokeWidth="0.5" />
            {Array.from({ length: 12 }).map((_, i) => {
                const a = (i / 12) * Math.PI * 2;
                return <line key={i} x1={+(40 + Math.sin(a) * 8).toFixed(2)} y1={+(62 - Math.cos(a) * 8).toFixed(2)} x2={+(40 + Math.sin(a) * 9.4).toFixed(2)} y2={+(62 - Math.cos(a) * 9.4).toFixed(2)} strokeWidth="0.7" stroke="#5a1820" />;
            })}
            <g stroke="#5a1820" strokeWidth="1.1">
                <line x1="40" y1="62" x2="40" y2="56" className="clock-hand" style={{ animationDuration: '60s' }} />
                <line x1="40" y1="62" x2="40" y2="53.5" className="clock-hand" style={{ animationDuration: '8s' }} />
            </g>
            <circle cx="40" cy="62" r="1" fill="#5a1820" stroke="none" />
        </svg>
    );
}
