'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookHeart, CalendarHeart, Gift, Home, MessageCircleHeart, Users } from 'lucide-react';
import { sceneState, STAGE } from '@/lib/store';

/**
 * Navbar mengambang di bawah layar: lompat ke tiap bagian undangan.
 * Item aktif mengikuti posisi scroll (sceneState.stage), termasuk bagian
 * yang tidak punya tombol sendiri (mis. hitung mundur -> "Acara").
 */
const ITEMS = [
    { label: 'Beranda', icon: Home, stage: STAGE.hero, covers: [STAGE.hero] },
    { label: 'Mempelai', icon: Users, stage: STAGE.groom, covers: [STAGE.groom, STAGE.bride] },
    { label: 'Acara', icon: CalendarHeart, stage: STAGE.events, covers: [STAGE.events, STAGE.countdown] },
    { label: 'Kisah', icon: BookHeart, stage: STAGE.story, covers: [STAGE.story] },
    { label: 'Ucapan', icon: MessageCircleHeart, stage: STAGE.rsvp, covers: [STAGE.rsvp] },
    { label: 'Kado', icon: Gift, stage: STAGE.gift, covers: [STAGE.gift, STAGE.finale] },
] as const;

function goTo(stage: number) {
    document.querySelector(`[data-stage="${stage}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function BottomNav() {
    const [current, setCurrent] = useState<number>(STAGE.hero);

    useEffect(() => {
        const id = setInterval(() => setCurrent(Math.round(sceneState.stage)), 200);
        return () => clearInterval(id);
    }, []);

    return (
        <motion.nav
            aria-label="Navigasi undangan"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.9rem,env(safe-area-inset-bottom))]"
        >
            {/* Ikon saja; label hanya tampil di menu aktif agar tetap lega.
                Latar cukup pekat sehingga konten di belakangnya tidak tembus. */}
            <ul className="pointer-events-auto relative flex items-center gap-1 rounded-full border border-[rgba(226,191,133,0.4)] bg-[rgba(60,14,21,0.92)] p-1.5 shadow-[0_18px_40px_-14px_rgba(20,3,6,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                {ITEMS.map((item) => {
                    const active = (item.covers as readonly number[]).includes(current);
                    const Icon = item.icon;
                    return (
                        <li key={item.label}>
                            <motion.button
                                layout
                                type="button"
                                onClick={() => goTo(item.stage)}
                                aria-label={item.label}
                                aria-current={active ? 'true' : undefined}
                                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                className={`relative flex h-10 items-center justify-center rounded-full transition-colors ${
                                    active ? 'gap-1.5 px-3.5 text-[#4a1119]' : 'w-10 text-ivory/70 hover:text-gold'
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="nav-active"
                                        className="absolute inset-0 rounded-full bg-gradient-to-b from-[#fff0cf] to-[#d9b273] shadow-[0_6px_18px_-6px_rgba(226,191,133,0.8)]"
                                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                    />
                                )}
                                <Icon size={18} strokeWidth={1.9} className="relative shrink-0" aria-hidden />
                                {active && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.08 }}
                                        className="relative whitespace-nowrap text-[0.68rem] font-semibold tracking-wide"
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </motion.button>
                        </li>
                    );
                })}
            </ul>
        </motion.nav>
    );
}
