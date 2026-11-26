'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin } from 'lucide-react';
import { BRIDE, COUNTDOWN_TARGET, EVENTS, GROOM } from '@/constants';
import { STAGE } from '@/lib/store';
import { dateParts, formatTime } from '@/lib/format';
import { Reveal, SectionTitle, Stage } from '@/components/ui/primitives';
import JamGadang from '@/components/scene/JamGadang';

/* ------------------------------------------------------------------ */
/*  Stage 3 - Jadwal acara: kartu tanggal sengaja tanpa objek 3D, info jadi fokus      lokasi                     */
/* ------------------------------------------------------------------ */
export function Events() {
    return (
        <Stage index={STAGE.events} id="jadwal">
            <div className="mx-auto max-w-xl px-5 pb-10 pt-24">
                <div className="space-y-9">
                    <SectionTitle eyebrow="Save The Date" title="Jadwal Acara" subtitle="Dengan penuh syukur, kami mengundang Anda untuk hadir dan berbagi kebahagiaan bersama kami." />
                    <div className="space-y-6">
                        {EVENTS.map((ev, i) => {
                            const d = dateParts(ev.dateISO);
                            return (
                                <Reveal key={ev.title + i} delay={0.05}>
                                    <article className="glass overflow-hidden px-5 py-7 sm:px-8">
                                        <p className="eyebrow text-center">{ev.title}</p>

                                        {/* Tanggal & jam: dua blok besar, langsung terbaca */}
                                        <div className="mt-5 grid grid-cols-[auto_1px_1fr] items-center gap-5 sm:gap-7">
                                            <div className="text-center">
                                                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-gold">{d.weekday}</p>
                                                <p className="title-serif text-gold-gradient text-[4.2rem] leading-[0.95]">{d.day}</p>
                                                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-muted">
                                                    {d.month} {d.year}
                                                </p>
                                            </div>
                                            <span className="h-20 w-px bg-gradient-to-b from-transparent via-[var(--gold)] to-transparent" />
                                            <div className="space-y-1">
                                                <p className="flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold">
                                                    <Clock size={13} /> Pukul
                                                </p>
                                                <p className="title-serif text-[1.4rem] leading-tight text-ivory sm:text-[1.65rem]">{formatTime(ev.timeStart, ev.timeEnd)}</p>
                                            </div>
                                        </div>

                                        <div className="mt-6 space-y-1 border-t border-[var(--line)] pt-5 text-center">
                                            <p className="title-serif text-xl text-ivory">{ev.location}</p>
                                            <p className="mx-auto max-w-xs text-xs leading-relaxed text-muted">{ev.address}</p>
                                            <a href={ev.maps} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-4">
                                                <MapPin size={14} /> Lihat Peta
                                            </a>
                                        </div>
                                    </article>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>
        </Stage>
    );
}

/* ------------------------------------------------------------------ */
/*  Stage 4 - Hitung mundur (ringkas)                                   */
/* ------------------------------------------------------------------ */
function useCountdown() {
    const [left, setLeft] = useState<{ d: number; h: number; m: number; s: number } | null>(null);
    useEffect(() => {
        const target = new Date(COUNTDOWN_TARGET).getTime();
        const tick = () => {
            const diff = Math.max(0, target - Date.now());
            setLeft({
                d: Math.floor(diff / 86400000),
                h: Math.floor((diff / 3600000) % 24),
                m: Math.floor((diff / 60000) % 60),
                s: Math.floor((diff / 1000) % 60),
            });
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);
    return left;
}

function Tile({ value, label }: { value: number | undefined; label: string }) {
    const text = value === undefined ? '--' : String(value).padStart(2, '0');
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#fff0cf]/60 bg-gradient-to-b from-[#f0d29c] via-[#e2bf85] to-[#b8894a] px-1 py-4 shadow-[0_12px_28px_-12px_rgba(20,3,6,0.9),inset_0_1px_0_rgba(255,255,255,0.6)]">
            <div className="relative h-12 w-full overflow-hidden text-center">
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                        key={text}
                        initial={{ y: 26, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -26, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                        className="absolute inset-0 font-serif text-[2.4rem] font-semibold leading-[3rem] text-[#4a1119] md:text-5xl"
                    >
                        {text}
                    </motion.span>
                </AnimatePresence>
            </div>
            <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[#5a1820]">{label}</span>
        </div>
    );
}

function calendarUrl() {
    const ev = EVENTS[1];
    const pad = (n: number) => String(n).padStart(2, '0');
    const day = ev.dateISO.replace(/-/g, '');
    const [hh, mm] = ev.timeStart.split(':').map(Number);
    const endHour = /^\d/.test(ev.timeEnd) ? ev.timeEnd : `${pad((hh + 2) % 24)}:${pad(mm)}`;
    const p = new URLSearchParams({
        action: 'TEMPLATE',
        text: `Pernikahan ${GROOM.nickname} & ${BRIDE.nickname}`,
        dates: `${day}T${ev.timeStart.replace(':', '')}00/${day}T${endHour.replace(':', '')}00`,
        ctz: 'Asia/Jakarta',
        details: `${ev.title} - ${GROOM.name} & ${BRIDE.name}`,
        location: `${ev.location}, ${ev.address}`,
    });
    return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

export function Countdown() {
    const left = useCountdown();
    return (
        <Stage index={STAGE.countdown}>
            <div className="mx-auto max-w-xl px-5 pb-24 pt-10">
                <div className="space-y-8">
                    <JamGadang className="mx-auto w-24 text-[var(--gold)] drop-shadow-[0_6px_20px_rgba(226,191,133,0.35)]" />
                    <SectionTitle eyebrow="Menuju Hari Istimewa" title="Menghitung Hari" />
                    <Reveal>
                        <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
                            <Tile value={left?.d} label="Hari" />
                            <Tile value={left?.h} label="Jam" />
                            <Tile value={left?.m} label="Menit" />
                            <Tile value={left?.s} label="Detik" />
                        </div>
                    </Reveal>
                    <Reveal className="text-center">
                        <a href={calendarUrl()} target="_blank" rel="noopener noreferrer" className="btn-gold">
                            <CalendarPlus size={16} /> Simpan ke Kalender
                        </a>
                    </Reveal>
                </div>
            </div>
        </Stage>
    );
}
