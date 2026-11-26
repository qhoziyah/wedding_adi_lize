'use client';

import { useEffect, useMemo } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { sceneState, STAGE_COUNT } from '@/lib/store';
import RumahGadang from './RumahGadang';

/*
 * Lanskap Minangkabau bergaya ukiran (engraving) pastel:
 * langit bergaris halus, bukit berkabut, air terjun, pepohonan merah muda/sage/emas,
 * dua Rumah Gadang, burung & kelopak bunga. Semua lapisan bergerak parallax saat scroll.
 */

const INK = '#7a4f42';

/* ---------- util bentuk ---------- */
function seeded(seed: number) {
    let s = seed;
    return () => {
        s = (s * 16807) % 2147483647;
        return s / 2147483647;
    };
}

/** Bentuk bergerigi lembut ala kanopi pohon ukiran */
function blob(cx: number, cy: number, rx: number, ry: number, n: number, seed: number) {
    const r = seeded(seed);
    const pts: [number, number][] = [];
    for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const k = 0.84 + r() * 0.3;
        pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[(i + 1) % n];
        const br = Math.hypot(x2 - x1, y2 - y1) * 0.58;
        d += ` A${br.toFixed(1)} ${br.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }
    return d + 'Z';
}

const PALETTE = {
    pink: ['#b9858a', '#cf9fa2', '#e6c4c2'],
    rose: ['#a8707a', '#c48b92', '#ddb0b2'],
    sage: ['#8d9a80', '#a9b59b', '#cdd5c0'],
    gold: ['#b99459', '#cfb07a', '#e4cfa2'],
    blush: ['#c6a3a0', '#dbbdb8', '#efdcd6'],
} as const;

type Tone = keyof typeof PALETTE;

function Tree({ x, y, s, tone, seed, sway = 0 }: { x: number; y: number; s: number; tone: Tone; seed: number; sway?: number }) {
    const [dark, mid, light] = PALETTE[tone];
    const shapes = useMemo(
        () => ({
            base: blob(0, -52, 40, 36, 13, seed),
            midA: blob(-12, -62, 28, 24, 10, seed + 7),
            midB: blob(14, -58, 24, 22, 9, seed + 13),
            top: blob(-2, -78, 22, 18, 9, seed + 21),
            hi: blob(-8, -82, 11, 9, 7, seed + 31),
        }),
        [seed],
    );
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <g className="sway" style={{ animationDelay: `${-sway}s`, animationDuration: `${7 + (seed % 5)}s` }}>
                <path d="M-3 0 C-2 -14 -6 -26 -2 -40 L2 -40 C5 -26 2 -14 4 0Z" fill="#7d5a45" />
                <path d={shapes.base} fill={dark} stroke={INK} strokeWidth={0.5} strokeOpacity={0.5} />
                <path d={shapes.base} fill="url(#hatchD)" opacity={0.55} />
                <path d={shapes.midA} fill={mid} stroke={INK} strokeWidth={0.4} strokeOpacity={0.4} />
                <path d={shapes.midB} fill={mid} stroke={INK} strokeWidth={0.4} strokeOpacity={0.4} />
                <path d={shapes.midA} fill="url(#stipple)" opacity={0.5} />
                <path d={shapes.top} fill={light} stroke={INK} strokeWidth={0.4} strokeOpacity={0.35} />
                <path d={shapes.hi} fill="#fbf3ea" opacity={0.55} />
            </g>
        </g>
    );
}

function Cloud({ x, y, s, seed, delay }: { x: number; y: number; s: number; seed: number; delay: number }) {
    const d = useMemo(() => blob(0, 0, 60, 16, 12, seed), [seed]);
    const d2 = useMemo(() => blob(-18, -8, 30, 12, 9, seed + 3), [seed]);
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <g className="drift" style={{ animationDelay: `${-delay}s` }}>
                <path d={d} fill="#fbf4ec" stroke="#c9a493" strokeWidth={0.5} opacity={0.9} />
                <path d={d2} fill="#fffaf4" stroke="#c9a493" strokeWidth={0.4} opacity={0.9} />
                <path d={d} fill="url(#hatchH)" opacity={0.35} />
            </g>
        </g>
    );
}

function Bird({ delay, y, s }: { delay: number; y: number; s: number }) {
    return (
        <g className="bird" style={{ animationDelay: `${-delay}s` }}>
            <g transform={`translate(0 ${y}) scale(${s})`}>
                <path className="wing" d="M-7 0 Q-3.5 -4 0 0 Q3.5 -4 7 0" fill="none" stroke={INK} strokeWidth={1.1} strokeLinecap="round" />
            </g>
        </g>
    );
}

/* Lapisan bergerak dengan kecepatan berbeda = efek kedalaman */
function useLayer(progress: ReturnType<typeof useSpring>, depth: number) {
    return useTransform(progress, [0, 1], [0, -depth]);
}

export default function Landscape({ opened }: { opened: boolean }) {
    const { scrollYProgress } = useScroll();
    const p = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.6 });
    const ySky = useLayer(p, 12);
    const yFar = useLayer(p, 24);
    const yFall = useLayer(p, 38);
    const yMid = useLayer(p, 55);
    const yHouse = useLayer(p, 75);
    const yFront = useLayer(p, 110);
    // Kabut kertas menebal di tengah halaman supaya teks tetap terbaca
    const veil = useTransform(p, [0, 0.07, 0.9, 1], [0, 0.42, 0.42, 0.05]);

    // Hitung "stage" aktif dari posisi scroll (dipakai navbar bawah)
    useEffect(() => {
        let raf = 0;
        let els: HTMLElement[] = [];
        const loop = () => {
            if (els.length !== STAGE_COUNT)
                els = Array.from(document.querySelectorAll<HTMLElement>('[data-stage]')).sort((a, b) => Number(a.dataset.stage) - Number(b.dataset.stage));
            let target = 0;
            if (sceneState.isOpen && els.length === STAGE_COUNT) {
                const vh = window.innerHeight;
                for (let i = 1; i < els.length; i++) {
                    const top = els[i].getBoundingClientRect().top;
                    target += Math.min(1, Math.max(0, (vh * 0.96 - top) / (vh * 0.92)));
                }
            }
            sceneState.stage += (target - sceneState.stage) * 0.12;
            raf = requestAnimationFrame(loop);
        };
        loop();
        return () => cancelAnimationFrame(raf);
    }, []);

    const mountainsFar = 'M-20 330 L-20 250 Q20 215 60 238 Q95 190 140 222 Q175 175 215 205 Q260 160 300 214 Q340 190 420 232 L420 330Z';
    const mountainsMid = 'M-20 380 L-20 300 Q30 262 80 292 Q120 270 160 300 L240 300 Q285 262 330 286 Q380 258 420 292 L420 380Z';
    const cliff = 'M150 470 Q148 380 166 320 Q172 288 192 272 Q204 266 214 274 Q236 292 240 340 Q252 400 252 470Z';

    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[radial-gradient(120%_90%_at_50%_35%,#7a2430_0%,#5a1820_55%,#3c0f15_100%)]" aria-hidden>
            <motion.div
                className="absolute inset-0 origin-[50%_70%]"
                initial={{ scale: 1.22, opacity: 0 }}
                animate={{ scale: opened ? 1 : 1.12, opacity: 1 }}
                transition={{ duration: opened ? 3.2 : 2, ease: [0.22, 1, 0.36, 1] }}
            >
                <svg viewBox="0 0 400 760" preserveAspectRatio="xMidYMax slice" className="h-full w-full opacity-[0.22] mix-blend-screen [filter:grayscale(1)_sepia(0.9)_saturate(1.6)_hue-rotate(-12deg)_contrast(1.15)]">
                    <defs>
                        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#f3e6da" />
                            <stop offset="0.45" stopColor="#f2dcd3" />
                            <stop offset="1" stopColor="#f1e4d6" />
                        </linearGradient>
                        <linearGradient id="cliffG" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0" stopColor="#8c5c4c" />
                            <stop offset="0.5" stopColor="#b17f69" />
                            <stop offset="1" stopColor="#7e5242" />
                        </linearGradient>
                        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#fff6ea" />
                            <stop offset="1" stopColor="#f6e5cf" />
                        </linearGradient>
                        <radialGradient id="mist">
                            <stop offset="0" stopColor="#fffaf3" stopOpacity="0.95" />
                            <stop offset="1" stopColor="#fffaf3" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id="sun">
                            <stop offset="0" stopColor="#fff7e8" stopOpacity="1" />
                            <stop offset="0.5" stopColor="#f8e3cf" stopOpacity="0.6" />
                            <stop offset="1" stopColor="#f8e3cf" stopOpacity="0" />
                        </radialGradient>
                        {/* garis ukiran */}
                        <pattern id="hatchH" width="6" height="2.6" patternUnits="userSpaceOnUse">
                            <path d="M0 1.3H6" stroke="#b48675" strokeWidth="0.35" />
                        </pattern>
                        <pattern id="hatchD" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
                            <path d="M0 1.5H3" stroke={INK} strokeWidth="0.45" />
                        </pattern>
                        <pattern id="hatchV" width="2.2" height="6" patternUnits="userSpaceOnUse">
                            <path d="M1.1 0V6" stroke={INK} strokeWidth="0.35" />
                        </pattern>
                        <pattern id="stipple" width="4" height="4" patternUnits="userSpaceOnUse">
                            <circle cx="1" cy="1" r="0.45" fill={INK} />
                            <circle cx="3" cy="3" r="0.35" fill={INK} />
                        </pattern>
                    </defs>

                    {/* langit */}
                    <motion.g style={{ y: ySky }}>
                        <rect x="-50" y="-60" width="500" height="520" fill="url(#sky)" />
                        <circle cx="210" cy="150" r="120" fill="url(#sun)" className="glow" />
                        <rect x="-50" y="-60" width="500" height="430" fill="url(#hatchH)" opacity="0.38" />
                        <Cloud x={70} y={95} s={1.1} seed={3} delay={4} />
                        <Cloud x={300} y={70} s={0.9} seed={11} delay={20} />
                        <Cloud x={230} y={175} s={1.3} seed={17} delay={12} />
                        <Cloud x={40} y={210} s={0.8} seed={29} delay={30} />
                        <Bird delay={0} y={120} s={1} />
                        <Bird delay={1.4} y={132} s={0.8} />
                        <Bird delay={9} y={90} s={0.9} />
                        <Bird delay={10.2} y={100} s={0.7} />
                    </motion.g>

                    {/* pegunungan */}
                    <motion.g style={{ y: yFar }}>
                        <path d={mountainsFar} fill="#e9d2c6" stroke="#c79e8e" strokeWidth="0.6" />
                        <path d={mountainsFar} fill="url(#hatchH)" opacity="0.45" />
                        <ellipse cx="200" cy="300" rx="260" ry="40" fill="url(#mist)" className="mist" />
                        <path d={mountainsMid} fill="#dfc1b4" stroke="#b98d7c" strokeWidth="0.6" />
                        <path d={mountainsMid} fill="url(#hatchD)" opacity="0.18" />
                    </motion.g>

                    {/* tebing & air terjun */}
                    <motion.g style={{ y: yFall }}>
                        <Tree x={120} y={392} s={1.15} tone="gold" seed={41} sway={2} />
                        <Tree x={285} y={396} s={1.2} tone="pink" seed={53} sway={4} />
                        <path d={cliff} fill="url(#cliffG)" stroke={INK} strokeWidth="0.7" />
                        <path d={cliff} fill="url(#hatchD)" opacity="0.5" />
                        <path d="M190 278 Q186 320 184 360 Q182 420 176 470 L222 470 Q214 420 212 360 Q210 318 206 280Z" fill="url(#water)" />
                        {[184, 190, 196, 202, 208].map((xx, i) => (
                            <path
                                key={xx}
                                className="flow"
                                style={{ animationDelay: `${-i * 0.35}s` }}
                                d={`M${xx + 4} 282 Q${xx} 360 ${xx - 6 + i * 1.2} 470`}
                                fill="none"
                                stroke="#d9bfa9"
                                strokeWidth="0.8"
                                strokeDasharray="10 14"
                                strokeLinecap="round"
                            />
                        ))}
                        <ellipse cx="200" cy="468" rx="70" ry="22" fill="url(#mist)" className="mist" />
                        <Tree x={140} y={474} s={1.4} tone="rose" seed={61} sway={1} />
                        <Tree x={262} y={470} s={1.35} tone="sage" seed={67} sway={3} />
                        <Tree x={330} y={462} s={1.2} tone="blush" seed={71} sway={5} />
                        <Tree x={62} y={458} s={1.25} tone="pink" seed={79} sway={6} />
                    </motion.g>

                    {/* barisan pohon tengah + sungai */}
                    <motion.g style={{ y: yMid }}>
                        <path d="M-20 520 Q100 480 200 492 Q300 480 420 512 L420 900 L-20 900Z" fill="#efe1d1" />
                        <path d="M-20 520 Q100 480 200 492 Q300 480 420 512 L420 900 L-20 900Z" fill="url(#hatchH)" opacity="0.35" />
                        <path d="M178 492 Q160 530 210 560 Q260 590 220 640 Q190 680 240 760 L300 760 Q252 690 280 640 Q310 585 250 552 Q214 528 222 492Z" fill="#f8efe3" stroke="#cdb19c" strokeWidth="0.5" />
                        {[0, 1, 2, 3].map((i) => (
                            <path key={i} className="ripple" style={{ animationDelay: `${-i * 0.9}s` }} d={`M${206 + i * 8} ${540 + i * 34} q12 4 24 0`} fill="none" stroke="#c9a891" strokeWidth="0.6" />
                        ))}
                        <Tree x={18} y={540} s={1.3} tone="sage" seed={83} sway={2} />
                        <Tree x={380} y={548} s={1.4} tone="gold" seed={89} sway={7} />
                    </motion.g>

                    {/* Rumah Gadang */}
                    <motion.g style={{ y: yHouse }}>
                        <RumahGadang x={238} y={575} s={0.72} />
                        <RumahGadang x={-6} y={660} s={1.22} />
                    </motion.g>

                    {/* pepohonan depan */}
                    <motion.g style={{ y: yFront }}>
                        <Tree x={-10} y={760} s={2.2} tone="pink" seed={97} sway={1} />
                        <Tree x={392} y={770} s={2.4} tone="sage" seed={101} sway={3} />
                        <Tree x={330} y={800} s={1.7} tone="blush" seed={107} sway={5} />
                        <path d="M-20 740 Q120 712 220 732 Q320 748 420 728 L420 900 L-20 900Z" fill="#f1e5d6" stroke="#cdb19c" strokeWidth="0.5" />
                        <path d="M-20 740 Q120 712 220 732 Q320 748 420 728 L420 900 L-20 900Z" fill="url(#hatchH)" opacity="0.4" />
                    </motion.g>
                </svg>
            </motion.div>

            {/* kelopak bunga berguguran */}
            {Array.from({ length: 12 }).map((_, i) => (
                <span
                    key={i}
                    className="petal"
                    style={{
                        left: `${(i * 37) % 100}%`,
                        animationDelay: `${-i * 1.7}s`,
                        animationDuration: `${11 + (i % 4) * 2.5}s`,
                        background: i % 3 === 0 ? '#e7c7a8' : i % 3 === 1 ? '#dba9ad' : '#c9d1bb',
                    }}
                />
            ))}

            <motion.div className="absolute inset-0 bg-[#4a1119]" style={{ opacity: veil }} />
        </div>
    );
}
