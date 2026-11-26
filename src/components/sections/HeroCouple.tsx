'use client';

import { Instagram } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { BRIDE, EVENTS, GROOM, INTRO_TEXT, LOVE_STORY, RELIGIOUS_QUOTE, RELIGIOUS_QUOTE_SOURCE } from '@/constants';
import { STAGE } from '@/lib/store';
import { dateParts, formatTime } from '@/lib/format';
import { Gonjong, Reveal, SectionTitle, Stage, Ukiran } from '@/components/ui/primitives';

/* ------------------------------------------------------------------ */
/*  Stage 0 - Hero (nama di langit lanskap) + kutipan                    */
/* ------------------------------------------------------------------ */
export function Hero({ opened }: { opened: boolean }) {
    const d = dateParts(EVENTS[0].dateISO);
    return (
        <Stage index={STAGE.hero}>
            <div
                className="flex min-h-[100svh] flex-col items-center justify-start px-6 pb-12 pt-[max(4.2rem,env(safe-area-inset-top))] text-center"
                style={{ background: 'linear-gradient(to bottom, rgba(74,17,25,.88) 0%, rgba(74,17,25,.6) 42%, rgba(74,17,25,0) 70%)' }}
            >

                <div
                    className="flex w-full max-w-lg flex-col items-center gap-5 transition-all duration-[1800ms] ease-out"
                    style={{ opacity: opened ? 1 : 0, transform: opened ? 'none' : 'translateY(30px)', transitionDelay: '1.2s' }}
                >
                    <p className="eyebrow">The Wedding Of</p>
                    <h1 className="font-script text-gold-gradient flex flex-col items-center leading-[0.95] text-[4.4rem] sm:text-[6rem]">
                        <span>{GROOM.nickname}</span>
                        <span className="my-1 font-serif text-3xl italic text-gold/80">&amp;</span>
                        <span>{BRIDE.nickname}</span>
                    </h1>
                    <Ukiran />
                    <div className="flex items-end justify-center gap-4 text-ivory">
                        <span className="text-xs uppercase tracking-[0.35em] text-gold">{d.weekday}</span>
                        <span className="title-serif text-5xl leading-none">{d.day}</span>
                        <span className="text-xs uppercase tracking-[0.35em] text-gold">{d.month} {d.year}</span>
                    </div>
                    <div className="space-y-3 text-center">
                        <p className="rounded-full bg-[rgba(74,17,25,0.6)] px-4 py-1.5 text-sm tracking-wide text-ivory">
                            {formatTime(EVENTS[0].timeStart, EVENTS[0].timeEnd)} <span className="mx-1 text-gold">&middot;</span> {EVENTS[0].location}
                        </p>
                        <button
                            onClick={() => document.getElementById('jadwal')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                            className="btn-ghost"
                        >
                            Lihat Jadwal Lengkap
                        </button>
                    </div>
                    <div className="mt-2 hidden flex-col items-center gap-2 text-[0.6rem] uppercase tracking-[0.4em] text-muted">
                        <span>Gulir ke bawah</span>
                        <span className="relative block h-9 w-[1px] overflow-hidden bg-gold/20">
                            <span className="scroll-cue absolute left-0 top-0 block h-3 w-full bg-gold" />
                        </span>
                    </div>
                </div>
            </div>

            {/* Kutipan pembuka */}
            <div className="flex min-h-[85svh] items-center justify-center px-5 py-20">
                <Reveal className="glass mx-auto max-w-xl space-y-6 px-7 py-12 text-center md:px-12">
                    <p className="eyebrow">Bismillahirrahmanirrahim</p>
                    <p className="text-sm leading-relaxed text-muted">{INTRO_TEXT}</p>
                    <div className="ornament">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                            <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
                        </svg>
                    </div>
                    <p className="title-serif text-xl leading-relaxed text-ivory md:text-2xl">&ldquo;{RELIGIOUS_QUOTE}&rdquo;</p>
                    <p className="text-[0.7rem] uppercase tracking-[0.3em] text-gold">{RELIGIOUS_QUOTE_SOURCE}</p>
                </Reveal>
            </div>
        </Stage>
    );
}

/* ------------------------------------------------------------------ */
/*  Stage 1 & 2 - Mempelai (foto berbingkai gonjong + data)             */
/* ------------------------------------------------------------------ */
interface Person {
    name: string;
    father: string;
    mother: string;
    instagram: string;
}

/* Kartu muncul bertahap: label -> nama tersingkap -> ornamen memanjang -> orang tua -> Instagram */
const EASE = [0.22, 1, 0.36, 1] as const;
const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.96, filter: 'blur(10px)' },
    shown: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        transition: { duration: 0.9, ease: EASE, when: 'beforeChildren', staggerChildren: 0.14 },
    },
};
const itemVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const nameVariants: Variants = {
    hidden: { opacity: 0, y: '55%', clipPath: 'inset(0 0 100% 0)' },
    shown: { opacity: 1, y: '0%', clipPath: 'inset(0 0 0% 0)', transition: { duration: 1.1, ease: EASE } },
};
const photoVariants: Variants = {
    hidden: { opacity: 0, clipPath: 'inset(100% 0% 0% 0%)', scale: 1.18 },
    shown: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1, transition: { duration: 1.5, ease: EASE } },
};
const frameVariants: Variants = {
    hidden: { opacity: 0, y: 30, rotate: -2 },
    shown: { opacity: 1, y: 0, rotate: 0, transition: { duration: 1, ease: EASE } },
};

/** Bingkai lengkung bergonjong berisi ilustrasi pengantin Minang */
function ArchPhoto({ kind }: { kind: 'groom' | 'bride' }) {
    return (
        <motion.div variants={frameVariants} className="relative mx-auto w-[min(62vw,15rem)] pt-7">
            <Gonjong className="absolute left-1/2 top-0 z-10 w-16 -translate-x-1/2 bg-transparent text-[var(--gold)]" />
            <div className="rounded-t-full border border-[var(--line)] bg-[rgba(247,236,214,0.95)] p-2 shadow-[0_24px_50px_-24px_rgba(110,58,54,0.6)]">
                <div className="rounded-t-full border border-[rgba(154,91,85,0.45)] p-1.5">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-[radial-gradient(circle_at_50%_38%,#7e2834_0%,#561620_60%,#3c0f15_100%)]">
                        <motion.img
                            variants={photoVariants}
                            src={kind === 'groom' ? '/images/pria.webp' : '/images/wanita.webp'}
                            alt={kind === 'groom' ? 'Ilustrasi mempelai pria' : 'Ilustrasi mempelai wanita'}
                            className="breathe-img h-full w-full object-contain object-bottom px-1 pt-5 drop-shadow-[0_10px_18px_rgba(20,3,6,0.55)]"
                        />
                        {/* kilau menyapu foto */}
                        <motion.span
                            aria-hidden
                            className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                            variants={{ hidden: { x: '0%' }, shown: { x: '400%', transition: { delay: 1.3, duration: 1.4, ease: 'easeInOut' } } }}
                        />
                    </div>
                </div>
            </div>
            <div className="rabuang mx-3 mt-2" />
        </motion.div>
    );
}

const lineVariants: Variants = {
    hidden: { opacity: 0, scaleX: 0 },
    shown: { opacity: 1, scaleX: 1, transition: { duration: 0.9, ease: EASE } },
};

function PersonCard({ person, role, child }: { person: Person; role: string; child: string }) {
    return (
        <div className="flex min-h-[100svh] items-center justify-center px-5 pb-24 pt-20">
            <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: false, amount: 0.3 }}
                className="glass w-full max-w-md space-y-4 px-7 py-9 text-center"
            >
                <ArchPhoto kind={role === 'Mempelai Pria' ? 'groom' : 'bride'} />
                <motion.p variants={itemVariants} className="eyebrow pt-2">
                    {role}
                </motion.p>
                <div className="overflow-hidden pb-1">
                    {/* Nama panjang (mis. dengan gelar) dikecilkan agar tetap 1-2 baris & tidak menutupi foto */}
                    <motion.h3
                        variants={nameVariants}
                        className={`font-script text-gold-gradient leading-tight ${
                            person.name.length > 16 ? 'text-[2.2rem] md:text-5xl' : 'text-[2.9rem] md:text-6xl'
                        }`}
                    >
                        {person.name}
                    </motion.h3>
                </div>
                <motion.div variants={lineVariants} className="ornament">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
                    </svg>
                </motion.div>
                <motion.p variants={itemVariants} className="text-[0.68rem] uppercase tracking-[0.28em] text-muted">
                    {child}
                </motion.p>
                <motion.p variants={itemVariants} className="title-serif text-lg leading-snug text-ivory">
                    {person.father}
                    <span className="mx-2 text-gold">&amp;</span>
                    {person.mother}
                </motion.p>
                <motion.div variants={itemVariants}>
                    <a href={person.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-1">
                        <Instagram size={14} /> Instagram
                    </a>
                </motion.div>
            </motion.div>
        </div>
    );
}

export function Groom() {
    return (
        <Stage index={STAGE.groom}>
            <PersonCard person={GROOM} role="Mempelai Pria" child="Putra dari" />
        </Stage>
    );
}

export function Bride() {
    return (
        <Stage index={STAGE.bride}>
            <PersonCard person={BRIDE} role="Mempelai Wanita" child="Putri dari" />
        </Stage>
    );
}

/* ------------------------------------------------------------------ */
/*  Stage 3 - Kisah cinta                                               */
/* ------------------------------------------------------------------ */
export function Story() {
    // Tiap bab: baris pertama = judul, sisanya = isi. Bab satu baris = paragraf biasa.
    const chapters = LOVE_STORY.replace(/​/g, '')
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block) => {
            const [first, ...rest] = block.split('\n').map((line) => line.trim());
            return rest.length ? { title: first, text: rest.join(' ') } : { title: null, text: first };
        });
    return (
        <Stage index={STAGE.story}>
            <div className="mx-auto max-w-xl px-5 pb-28 pt-24">
                <div className="space-y-10">
                    <SectionTitle eyebrow="Perjalanan Kami" title="Kisah Cinta" />
                    <Reveal className="glass space-y-8 px-7 py-10 text-center md:px-10">
                        {chapters.map((chapter, i) => (
                            <div key={i} className="space-y-2">
                                {chapter.title && <h3 className="title-serif text-xl text-gold">{chapter.title}</h3>}
                                <p className="text-[0.92rem] leading-[1.85] text-muted">{chapter.text}</p>
                                {i < chapters.length - 1 && <span aria-hidden className="mx-auto mt-6 block h-px w-12 bg-gold/30" />}
                            </div>
                        ))}
                    </Reveal>
                </div>
            </div>
        </Stage>
    );
}
