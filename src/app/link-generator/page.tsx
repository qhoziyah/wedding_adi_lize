'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { BRIDE, GROOM } from '@/constants';

export default function LinkGenerator() {
    const [guestName, setGuestName] = useState('');
    const [waNumber, setWaNumber] = useState('');
    const [baseUrl, setBaseUrl] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setBaseUrl(window.location.origin);
    }, []);

    const invitationLink = `${baseUrl}?to=${encodeURIComponent(guestName)}`;

    const waMessage = `Assalamualaikum warahmatullahi wabarakatuh

Kepada Yth.
Bapak/Ibu/Saudara/i
*${guestName || '[Nama Tamu]'}*
_di tempat_

Dengan hormat, kami bermaksud mengundang Bapak/Ibu/Saudara/i dalam acara pernikahan kami:

*${GROOM.name} & ${BRIDE.name}*

Info lengkap mengenai waktu dan tempat acara dapat dilihat pada undangan kami berikut ini:

${invitationLink}

Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa.

Kami yang mengundang
*${GROOM.nickname} & ${BRIDE.nickname}*`;

    const handleCopy = () => {
        navigator.clipboard.writeText(waMessage);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleOpenWa = () => {
        const cleaned = waNumber.replace(/\D/g, '');
        const number = cleaned.startsWith('0') ? '62' + cleaned.slice(1) : cleaned;
        const url = number ? `https://wa.me/${number}?text=${encodeURIComponent(waMessage)}` : `https://wa.me/?text=${encodeURIComponent(waMessage)}`;

        // Kosongkan form agar siap untuk tamu berikutnya
        setGuestName('');
        setWaNumber('');

        // Di HP, tab baru akan tertinggal kosong (about:blank) setelah pindah ke aplikasi WhatsApp.
        // Jadi buka di tab yang sama; saat kembali dari WhatsApp, halaman ini tampil lagi.
        const isMobile = window.matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
        if (isMobile) window.location.href = url;
        else window.open(url, '_blank', 'noopener');
    };

    return (
        <div className="min-h-screen p-6 md:p-12">
            <div className="mx-auto max-w-2xl space-y-8">
                <header className="space-y-3 text-center">
                    <p className="eyebrow">Alat Bantu</p>
                    <h1 className="title-serif text-gold-gradient text-4xl">WA Link Generator</h1>
                    <p className="text-sm text-muted">Buat pesan undangan WhatsApp personal untuk setiap tamu.</p>
                </header>

                <div className="glass space-y-6 p-7">
                    <div className="grid gap-5 md:grid-cols-2">
                        <label className="block space-y-2">
                            <span className="text-[0.65rem] uppercase tracking-[0.25em] text-gold">Nama Tamu</span>
                            <input className="field" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Contoh: Bpk. Rehan & Keluarga" />
                        </label>
                        <label className="block space-y-2">
                            <span className="text-[0.65rem] uppercase tracking-[0.25em] text-gold">No. WhatsApp (opsional)</span>
                            <input className="field" value={waNumber} onChange={(e) => setWaNumber(e.target.value)} placeholder="0812…" />
                            <span className="text-[0.62rem] italic text-muted">Kosongkan untuk memilih kontak di WhatsApp.</span>
                        </label>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.25em] text-gold">
                            Pratinjau Pesan
                            <button onClick={handleCopy} className="flex items-center gap-1.5 normal-case tracking-normal text-muted transition-colors hover:text-gold">
                                {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Tersalin!' : 'Salin'}
                            </button>
                        </div>
                        <pre className="min-h-[280px] whitespace-pre-wrap rounded-2xl border border-gold/15 bg-black/25 p-4 font-sans text-sm leading-relaxed text-muted">{waMessage}</pre>
                    </div>

                    <div className="flex flex-col gap-3 pt-2 md:flex-row">
                        <button onClick={handleCopy} className="btn-gold flex-1">
                            <Copy size={15} /> Salin Pesan
                        </button>
                        <button onClick={handleOpenWa} className="btn-ghost flex-1 !py-4 !text-emerald-300 hover:!bg-emerald-400/10">
                            <Send size={15} /> Kirim ke WhatsApp
                        </button>
                    </div>
                </div>

                <footer className="text-center">
                    <a href="/" className="text-sm italic text-muted transition-colors hover:text-gold">
                        &larr; Kembali ke Undangan
                    </a>
                </footer>
            </div>
        </div>
    );
}
