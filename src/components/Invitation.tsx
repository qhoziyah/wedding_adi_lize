'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { sceneState } from '@/lib/store';
import Cover from '@/components/ui/Cover';
import Loader from '@/components/ui/Loader';
import AudioPlayer from '@/components/ui/AudioPlayer';
import QuickInfo from '@/components/ui/QuickInfo';
import BottomNav from '@/components/ui/BottomNav';
import { Bride, Groom, Hero, Story } from '@/components/sections/HeroCouple';
import { Countdown, Events } from '@/components/sections/EventsCountdown';
import { GiftSection, Rsvp } from '@/components/sections/RsvpGift';
import { Finale } from '@/components/sections/Finale';

import Landscape from '@/components/scene/Landscape';
import OrnateFrame from '@/components/scene/Ornate';

export default function Invitation({ guest }: { guest: string }) {
    const [ready, setReady] = useState(false);
    const [opened, setOpened] = useState(false);

    // Kunci scroll selama sampul belum dibuka
    useEffect(() => {
        if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
        document.documentElement.style.overflow = opened ? '' : 'hidden';
        return () => {
            document.documentElement.style.overflow = '';
        };
    }, [opened]);

    // Beri jeda singkat agar font & lanskap siap sebelum sampul tampil
    useEffect(() => {
        const id = setTimeout(() => setReady(true), 1200);
        return () => clearTimeout(id);
    }, []);

    const open = () => {
        sceneState.isOpen = true;
        setOpened(true);
    };

    return (
        <main className="relative min-h-screen overflow-x-clip">
            <Landscape opened={opened} />
            <OrnateFrame />

            <div className="relative z-10">
                <Hero opened={opened} />
                <Groom />
                <Bride />
                <Events />
                <Countdown />
                <Story />
                <Rsvp guest={guest} />
                <GiftSection />
                <Finale />
            </div>

            {opened && <AudioPlayer />}
            {opened && <QuickInfo />}
            {opened && <BottomNav />}

            <AnimatePresence>{ready && !opened && <Cover guest={guest} onOpen={open} />}</AnimatePresence>
            <AnimatePresence>{!ready && <Loader />}</AnimatePresence>
        </main>
    );
}
