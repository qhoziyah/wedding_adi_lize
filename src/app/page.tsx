'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Invitation from '@/components/Invitation';

function Page() {
    const guest = useSearchParams().get('to') || 'Tamu Undangan';
    return <Invitation guest={guest} />;
}

export default function Home() {
    return (
        <Suspense fallback={<div className="h-screen w-full bg-[#5a1820]" />}>
            <Page />
        </Suspense>
    );
}
