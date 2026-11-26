'use client';

import { Instagram, Phone } from 'lucide-react';
import { BRIDE, GROOM, HASHTAG, STUDIO_CREDIT } from '@/constants';
import { STAGE } from '@/lib/store';
import { Reveal, Stage } from '@/components/ui/primitives';

/* Stage 8 - Penutup: kembali ke lembah Rumah Gadang */
export function Finale() {
    return (
        <Stage index={STAGE.finale}>
            <div
                className="flex min-h-[100svh] flex-col items-center justify-end px-6 pb-[calc(max(0.9rem,env(safe-area-inset-bottom))+5.5rem)] pt-24 text-center"
                style={{ background: 'linear-gradient(to top, rgba(74,17,25,.95) 0%, rgba(74,17,25,.7) 45%, rgba(74,17,25,0) 72%)' }}
            >
                <Reveal once={false} className="flex max-w-lg flex-col items-center gap-5">
                    <p className="eyebrow">Terima Kasih</p>
                    <p className="title-serif max-w-sm text-lg leading-relaxed text-ivory">
                        Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
                    </p>
                    <h2 className="font-script text-gold-gradient text-6xl leading-tight sm:text-7xl">
                        {GROOM.nickname} &amp; {BRIDE.nickname}
                    </h2>
                    <p className="text-xs tracking-[0.3em] text-gold">{HASHTAG}</p>
                </Reveal>

                <div className="mt-12 flex items-center justify-center gap-4 border-t border-gold/15 pt-5 text-[0.62rem] text-muted">
                    <a href={STUDIO_CREDIT.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-gold">
                        <Instagram size={12} /> {STUDIO_CREDIT.name}
                    </a>
                    <span className="opacity-30">|</span>
                    <a href={STUDIO_CREDIT.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-gold">
                        <Phone size={12} /> {STUDIO_CREDIT.whatsappDisplay}
                    </a>
                </div>
            </div>
        </Stage>
    );
}
