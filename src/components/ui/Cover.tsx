'use client';

import { motion } from 'framer-motion';
import { BRIDE, GROOM } from '@/constants';
import { Gonjong, Ukiran } from '@/components/ui/primitives';

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Layar pembuka: nama di langit lanskap, kartu tamu & tombol di bawah */
export default function Cover({ guest, onOpen }: { guest: string; onOpen: () => void }) {
    return (
        <motion.div
            key="cover"
            className="fixed inset-0 z-40 flex flex-col items-center justify-between px-6 pb-[max(3.6rem,env(safe-area-inset-bottom))] pt-[max(4.4rem,env(safe-area-inset-top))] text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40, filter: 'blur(8px)' }}
            transition={{ duration: 1.3, ease: EASE }}
        >
            <motion.div
                initial={{ opacity: 0, y: -24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 1.4, ease: EASE }}
                className="flex flex-col items-center gap-3"
            >
                <Gonjong className="w-16 text-[var(--gold)]" draw />
                <p className="eyebrow">Walimatul &lsquo;Ursy</p>
                <h1 className="font-script text-gold-gradient flex flex-col items-center leading-[0.95] text-[4.2rem] sm:text-[5.2rem]">
                    <span>{GROOM.nickname}</span>
                    <span className="my-1 font-serif text-3xl italic text-gold/80">&amp;</span>
                    <span>{BRIDE.nickname}</span>
                </h1>
                <Ukiran />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1.3, ease: EASE }}
                className="flex w-full max-w-md flex-col items-center gap-4"
            >
                <div className="glass no-ukir w-full max-w-xs px-6 py-4">
                    <div className="rabuang mb-3" />
                    <p className="text-[0.62rem] uppercase tracking-[0.35em] text-muted">Kepada Yth.</p>
                    <p className="title-serif mt-1.5 text-2xl text-ivory">{guest}</p>
                    <p className="mt-1 text-[0.66rem] tracking-wide text-muted">Bapak/Ibu/Saudara/i</p>
                    <div className="rabuang mt-3 rotate-180" />
                </div>

                <button onClick={onOpen} className="btn-gold pulse-ring">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                        <path d="M3 8l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Buka Undangan
                </button>
                <p className="text-[0.6rem] uppercase tracking-[0.22em] text-muted/80">Aktifkan suara untuk pengalaman terbaik</p>
            </motion.div>
        </motion.div>
    );
}
