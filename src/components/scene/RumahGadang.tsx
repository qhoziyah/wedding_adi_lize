/*
 * Rumah Gadang bergaya ukiran: atap gonjong melengkung (ijuk), dinding berukir,
 * jendela berjajar, dan tiang-tiang panggung. Koordinat lokal: lebar 160, dasar tiang y=140.
 */
const INK = '#6e4536';

// Ujung-ujung gonjong (x, y) - yang luar paling tinggi
const TIPS: [number, number][] = [
    [6, 0],
    [46, 16],
    [114, 16],
    [154, 0],
];

function roofPath() {
    let d = `M${TIPS[0][0]} ${TIPS[0][1]}`;
    for (let i = 0; i < TIPS.length - 1; i++) {
        const [ax, ay] = TIPS[i];
        const [bx, by] = TIPS[i + 1];
        const vx = (ax + bx) / 2;
        const vy = i === 1 ? 50 : 56;
        // lengkung cekung khas gonjong: turun curam dari ujung lalu melandai
        d += ` Q${ax + (vx - ax) * 0.12} ${vy} ${vx} ${vy}`;
        d += ` Q${bx - (bx - vx) * 0.12} ${vy} ${bx} ${by}`;
    }
    d += ' Q150 58 168 80 L-8 80 Q10 58 6 0Z';
    return d;
}

const ROOF = roofPath();

// Motif pucuak rabuang (segitiga rebung) sebagai pita ukiran di dinding
function rabuang(x0: number, x1: number, y: number, h: number) {
    let d = '';
    for (let x = x0; x < x1 - 0.1; x += 6) d += `M${x} ${y + h}L${x + 3} ${y}L${x + 6} ${y + h}`;
    return d;
}

export default function RumahGadang({ x, y, s }: { x: number; y: number; s: number }) {
    return (
        <g transform={`translate(${x} ${y - 140 * s}) scale(${s})`}>
            {/* bayangan */}
            <ellipse cx="80" cy="141" rx="88" ry="6" fill="#b48a75" opacity="0.25" />

            {/* tiang panggung */}
            {[18, 34, 50, 66, 94, 110, 126, 142].map((px) => (
                <path key={px} d={`M${px} 114 L${px - 1} 140`} stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            ))}
            <path d="M14 126 H146" stroke={INK} strokeWidth="0.8" opacity="0.6" />
            {/* tangga */}
            <path d="M72 140 L76 114 M88 140 L84 114 M73 134 H87 M74 128 H86 M75 121 H85" stroke={INK} strokeWidth="1" fill="none" />

            {/* badan rumah (melebar ke atas) */}
            <path d="M6 80 L154 80 L146 114 L14 114Z" fill="#c9a07c" stroke={INK} strokeWidth="0.8" />
            <path d="M6 80 L154 80 L146 114 L14 114Z" fill="url(#hatchV)" opacity="0.35" />
            {/* pita ukiran atas */}
            <rect x="7" y="81" width="146" height="6" fill="#e6cf9e" />
            <path d={rabuang(8, 152, 81, 6)} fill="none" stroke={INK} strokeWidth="0.55" />
            {/* jendela */}
            {[22, 42, 62, 88, 108, 128].map((wx) => (
                <g key={wx}>
                    <rect x={wx} y="91" width="10" height="14" rx="1" fill="#8a5a42" stroke={INK} strokeWidth="0.6" />
                    <path d={`M${wx} 91 L${wx + 5} 88 L${wx + 10} 91`} fill="#e6cf9e" stroke={INK} strokeWidth="0.5" />
                    <path d={`M${wx + 5} 91 V105`} stroke="#e6cf9e" strokeWidth="0.5" />
                </g>
            ))}
            {/* pita ukiran bawah */}
            <rect x="13" y="108" width="134" height="6" fill="#e6cf9e" />
            <path d={rabuang(14, 146, 114, -6)} fill="none" stroke={INK} strokeWidth="0.55" />

            {/* atap gonjong ijuk */}
            <path d={ROOF} fill="#d9c49b" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
            <path d={ROOF} fill="url(#hatchV)" opacity="0.55" />
            <path d="M-6 78 Q80 70 166 78" fill="none" stroke={INK} strokeWidth="0.6" opacity="0.7" />
            {/* segitiga muka (singok) di tengah atap */}
            <path d="M64 80 L80 58 L96 80Z" fill="#e8d3a7" stroke={INK} strokeWidth="0.6" />
            <path d={rabuang(68, 92, 74, 6)} fill="none" stroke={INK} strokeWidth="0.45" />
            {/* menara runcing di ujung gonjong */}
            {TIPS.map(([tx, ty]) => (
                <path key={tx} d={`M${tx} ${ty + 2} L${tx} ${ty - 9}`} stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
            ))}
        </g>
    );
}
