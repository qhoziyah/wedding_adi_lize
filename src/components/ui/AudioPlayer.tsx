'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MUSIC_URL } from '@/constants';

export default function AudioPlayer() {
    const [playing, setPlaying] = useState(true);
    const audio = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        const a = new Audio(MUSIC_URL);
        a.loop = true;
        a.volume = 0.7;
        audio.current = a;
        a.play().catch(() => setPlaying(false));
        return () => a.pause();
    }, []);

    const toggle = () => {
        const a = audio.current;
        if (!a) return;
        if (playing) a.pause();
        else a.play().catch(() => undefined);
        setPlaying(!playing);
    };

    return (
        <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 18 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggle}
            aria-label={playing ? 'Jeda musik' : 'Putar musik'}
            className="glass no-ukir !fixed bottom-[calc(max(0.9rem,env(safe-area-inset-bottom))+4.6rem)] right-4 z-50 flex h-12 w-12 items-center justify-center !rounded-full"
        >
            <span className="flex h-4 items-end gap-[3px]">
                {[0, 1, 2, 3].map((i) => (
                    <span
                        key={i}
                        className="w-[3px] rounded-full bg-gold"
                        style={{
                            height: playing ? undefined : '4px',
                            animation: playing ? `eq 0.9s ease-in-out ${i * 0.17}s infinite alternate` : 'none',
                        }}
                    />
                ))}
            </span>
            <style>{`@keyframes eq { from { height: 3px } to { height: 16px } }`}</style>
        </motion.button>
    );
}
