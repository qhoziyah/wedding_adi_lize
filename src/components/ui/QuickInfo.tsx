'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { EVENTS } from '@/constants';
import { sceneState } from '@/lib/store';
import { dateParts } from '@/lib/format';

/**
 * Pil kecil di atas layar: tanggal & jam acara selalu terlihat, ketuk untuk
 * melompat ke jadwal lengkap. Disembunyikan saat jadwal sendiri sedang tampil.
 */
export default function QuickInfo() {
    const [show, setShow] = useState(false);
    const ev = EVENTS[0];
    const d = dateParts(ev.dateISO);

    useEffect(() => {
        const id = setInterval(() => {
            const s = sceneState.stage;
            // tampil setelah hero, sembunyi di area jadwal & hitung mundur
            setShow(s > 0.6 && !(s > 2.5 && s < 4.5));
        }, 250);
        return () => clearInterval(id);
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.button
                    key="qi"
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    onClick={() => document.getElementById('jadwal')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    className="glass no-ukir !fixed left-1/2 top-[max(0.9rem,env(safe-area-inset-top))] z-40 flex -translate-x-1/2 items-center gap-2 !rounded-full px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold"
                    aria-label="Lihat jadwal acara"
                >
                    <CalendarDays size={13} />
                    <span className="whitespace-nowrap">
                        {d.day} {d.month.slice(0, 3)} {d.year} &middot; {ev.timeStart.replace(':', '.')} WIB
                    </span>
                </motion.button>
            )}
        </AnimatePresence>
    );
}
