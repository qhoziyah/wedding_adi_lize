'use client';

import { motion } from 'framer-motion';
import { Gonjong } from '@/components/ui/primitives';

export default function Loader() {
    return (
        <motion.div
            key="loader"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#5a1820]"
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
        >
            <Gonjong className="w-28 text-[var(--gold)]" draw />
            <div className="space-y-2 text-center">
                <p className="eyebrow">Menyiapkan Undangan</p>
                <p className="text-xs text-muted">Mohon tunggu sebentar…</p>
            </div>
        </motion.div>
    );
}
