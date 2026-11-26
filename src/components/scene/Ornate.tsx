'use client';

/*
 * Bingkai barok krem-emas (sulur C/S + daun akantus), bunga peony & kupu-kupu
 * di sudut. Dipasang fixed di belakang konten, di atas lanskap.
 * Teknik "pita timbul": tiap sulur digambar 3x (garis emas tebal -> krem -> garis emas tipis).
 */

const GOLD = '#b8894a';
const CREAM = '#f7ecd6';

function Ribbon({ d, w = 9 }: { d: string; w?: number }) {
    return (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={d} stroke={GOLD} strokeWidth={w + 3} />
            <path d={d} stroke={CREAM} strokeWidth={w} />
            <path d={d} stroke={GOLD} strokeWidth={0.8} opacity={0.75} />
        </g>
    );
}

function Leaf({ d }: { d: string }) {
    return <path d={d} fill={CREAM} stroke={GOLD} strokeWidth={1.2} strokeLinejoin="round" />;
}

/** Sudut kiri-atas; sudut lain = hasil cermin */
function Corner() {
    return (
        <g>
            <Ribbon d="M170 22 C128 22 112 40 92 40 C70 40 62 16 40 18 C20 20 16 40 28 48 C38 54 48 44 41 36" />
            <Ribbon d="M22 190 C22 140 40 120 40 96 C40 72 16 66 18 44" />
            <Ribbon d="M40 96 C54 90 66 100 61 112 C57 121 45 118 47 109" w={6} />
            <Ribbon d="M92 40 C88 56 100 66 110 60 C118 55 113 45 106 48" w={6} />
            <Leaf d="M66 40 C74 58 96 66 118 58 C104 56 90 50 80 36 Z" />
            <Leaf d="M40 70 C58 78 66 100 58 122 C56 108 50 94 36 84 Z" />
            <Leaf d="M118 26 C132 14 150 14 164 24 C150 26 136 30 124 38 Z" />
            <circle cx="20" cy="20" r="4" fill={GOLD} />
        </g>
    );
}

/** Mahkota sulur simetris di tengah atas / bawah */
function Crest() {
    const half = 'M0 46 C18 46 26 24 44 20 C58 17 66 30 57 37 C50 42 43 34 49 29';
    return (
        <g>
            <Ribbon d={half} w={7} />
            <g transform="scale(-1 1)">
                <Ribbon d={half} w={7} />
            </g>
            <Leaf d="M0 44 C-8 30 -6 14 0 4 C6 14 8 30 0 44 Z" />
            <circle cx="0" cy="50" r="3.5" fill={GOLD} />
        </g>
    );
}

function Peony({ x, y, s, tone = 0 }: { x: number; y: number; s: number; tone?: number }) {
    const rings = [
        { r: 26, n: 7, c: tone ? '#c98a8f' : '#7d2430' },
        { r: 19, n: 6, c: tone ? '#dca4a6' : '#9b3340' },
        { r: 12, n: 5, c: tone ? '#efc9c6' : '#b9505b' },
    ];
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <g className="bloom">
                {rings.map((ring, k) =>
                    Array.from({ length: ring.n }).map((_, i) => (
                        <ellipse
                            key={`${k}-${i}`}
                            cx="0"
                            cy={-ring.r * 0.55}
                            rx={ring.r * 0.48}
                            ry={ring.r * 0.62}
                            fill={ring.c}
                            stroke="#5a1720"
                            strokeWidth="0.5"
                            strokeOpacity="0.5"
                            transform={`rotate(${(360 / ring.n) * i + k * 22})`}
                        />
                    )),
                )}
                {[0, 1, 2, 3, 4, 5].map((i) => (
                    <circle key={i} cx={+(Math.cos(i) * 3.5).toFixed(2)} cy={+(Math.sin(i * 1.3) * 3.5).toFixed(2)} r="1.3" fill="#e3b866" />
                ))}
            </g>
        </g>
    );
}

function Sprig({ x, y, r, s }: { x: number; y: number; r: number; s: number }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} className="sway">
            <path d="M0 0 C4 -20 2 -40 8 -60" stroke="#8a6a3f" strokeWidth="1" fill="none" />
            {[-14, -28, -42].map((yy, i) => (
                <path key={yy} d={`M${2 + i} ${yy} q${i % 2 ? 12 : -12} -6 ${i % 2 ? 16 : -16} -16 q${i % 2 ? -10 : 10} 2 ${i % 2 ? -16 : 16} 16Z`} fill="#c8a66a" opacity="0.85" />
            ))}
            {[0, 1, 2, 3].map((i) => (
                <circle key={i} cx={8 + (i % 2) * 4} cy={-60 - i * 3} r="2.2" fill="#a3242f" />
            ))}
        </g>
    );
}

function Butterfly({ x, y, s, delay = 0 }: { x: number; y: number; s: number; delay?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <g className="flutter-path" style={{ animationDelay: `${-delay}s` }}>
                <g className="flap" style={{ animationDelay: `${-delay}s` }}>
                    <path d="M0 0 C-14 -16 -26 -8 -20 2 C-26 10 -12 16 0 2Z" fill="#e39a3b" stroke="#5a2a12" strokeWidth="0.8" />
                    <path d="M0 0 C14 -16 26 -8 20 2 C26 10 12 16 0 2Z" fill="#e39a3b" stroke="#5a2a12" strokeWidth="0.8" />
                    <circle cx="-14" cy="-5" r="1.6" fill="#fff3dc" />
                    <circle cx="14" cy="-5" r="1.6" fill="#fff3dc" />
                </g>
                <path d="M0 -6 V8" stroke="#3b1a0c" strokeWidth="1.6" strokeLinecap="round" />
            </g>
        </g>
    );
}

function Bouquet() {
    return (
        <g>
            <Sprig x={10} y={70} r={-20} s={1} />
            <Sprig x={60} y={20} r={40} s={0.9} />
            <Peony x={18} y={22} s={1.15} />
            <Peony x={58} y={-2} s={0.75} tone={1} />
            <Peony x={-4} y={64} s={0.7} tone={1} />
        </g>
    );
}

export default function OrnateFrame() {
    return (
        <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden>
            {/* garis bingkai lurus di antara sudut */}
            <div className="absolute inset-[11px] rounded-[26px] border-[3px] border-[#b8894a] shadow-[inset_0_0_0_3px_#f7ecd6,inset_0_0_0_4px_#b8894a,inset_0_0_60px_rgba(20,4,8,0.55)]" />

            {(['tl', 'tr', 'bl', 'br'] as const).map((pos) => (
                <svg
                    key={pos}
                    viewBox="0 0 200 200"
                    className={`absolute h-[clamp(110px,30vw,190px)] w-[clamp(110px,30vw,190px)] ${pos[0] === 't' ? 'top-0' : 'bottom-0'} ${pos[1] === 'l' ? 'left-0' : 'right-0'}`}
                    style={{ transform: `scale(${pos[1] === 'r' ? -1 : 1}, ${pos[0] === 'b' ? -1 : 1})` }}
                >
                    <Corner />
                </svg>
            ))}

            <svg viewBox="-80 0 160 60" className="absolute left-1/2 top-0 w-[clamp(110px,32vw,180px)] -translate-x-1/2">
                <Crest />
            </svg>
            <svg viewBox="-80 0 160 60" className="absolute bottom-0 left-1/2 w-[clamp(110px,32vw,180px)] -translate-x-1/2 -scale-y-100">
                <Crest />
            </svg>

            {/* bunga & kupu-kupu: kanan atas & kiri bawah, seperti rangkaian pada undangan cetak */}
            <svg viewBox="-20 -40 120 140" className="absolute right-[-18px] top-[15%] w-[clamp(64px,19vw,120px)] opacity-90">
                <Bouquet />
                <Butterfly x={-4} y={-20} s={0.8} />
            </svg>
            <svg viewBox="-20 -40 120 140" className="absolute bottom-[16%] left-[-18px] w-[clamp(64px,19vw,120px)] opacity-90 -scale-x-100">
                <Bouquet />
                <Butterfly x={70} y={70} s={0.7} delay={3} />
            </svg>
        </div>
    );
}
