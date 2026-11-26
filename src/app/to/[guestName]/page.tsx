'use client';

import { useParams } from 'next/navigation';
import Invitation from '@/components/Invitation';

export default function GuestPage() {
    const raw = useParams()?.guestName?.toString();
    let guest = 'Tamu Undangan';
    if (raw) {
        try {
            guest = decodeURIComponent(raw).replace(/-/g, ' ');
        } catch {
            guest = raw.replace(/-/g, ' ');
        }
    }
    return <Invitation guest={guest} />;
}
