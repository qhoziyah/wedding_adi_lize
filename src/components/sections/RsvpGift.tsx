'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Clock, Copy, Gift, MessageSquare, Send, User, Users } from 'lucide-react';
import { GIFT_ACCOUNTS, GIFT_ADDRESS, WEDDING_ID } from '@/constants';
import { STAGE } from '@/lib/store';
import { supabase } from '@/lib/supabase';
import { Reveal, SectionTitle, Stage } from '@/components/ui/primitives';

interface RSVPData {
    id: string;
    name: string;
    attendance: string;
    message: string;
    created_at: string;
}

const DEFAULT_GUEST = 'Tamu Undangan';
/** Jumlah ucapan yang dimuat setiap kali (tanpa batas total; tombol "Lihat ucapan lainnya") */
const PAGE_SIZE = 20;

/* ------------------------------------------------------------------ */
/*  Stage 7 - RSVP & ucapan*/
/* ------------------------------------------------------------------ */
export function Rsvp({ guest }: { guest: string }) {
    const personal = guest && guest !== DEFAULT_GUEST;
    const storageKey = `rsvp_${WEDDING_ID}_${guest.replace(/\s+/g, '_')}`;
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
    const [form, setForm] = useState({ name: personal ? guest : '', attendance: 'hadir', message: '' });
    const [book, setBook] = useState<RSVPData[]>([]);
    const [total, setTotal] = useState(0);
    const [loadingMore, setLoadingMore] = useState(false);

    /** Ambil ucapan per halaman (PAGE_SIZE). `from = 0` = muat ulang dari yang terbaru. */
    const load = useCallback(async (from = 0) => {
        if (!supabase) return;
        const { data, error, count } = await supabase
            .from('rsvps')
            .select('*', { count: 'exact' })
            .eq('couple', WEDDING_ID)
            .order('created_at', { ascending: false })
            .range(from, from + PAGE_SIZE - 1);
        if (error || !data) return;
        setBook((prev) => {
            const rows = data as RSVPData[];
            if (from === 0) return rows;
            const seen = new Set(prev.map((r) => r.id));
            return [...prev, ...rows.filter((r) => !seen.has(r.id))];
        });
        if (count !== null) setTotal(count);
    }, []);

    const loadMore = async () => {
        setLoadingMore(true);
        await load(book.length);
        setLoadingMore(false);
    };

    useEffect(() => {
        try {
            if (localStorage.getItem(storageKey)) setStatus('success');
        } catch {
            /* storage diblokir - abaikan */
        }
        load();
    }, [storageKey, load]);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        const row = { name: form.name.trim() || guest || DEFAULT_GUEST, attendance: form.attendance, message: form.message, couple: WEDDING_ID };
        if (supabase) {
            const { error } = await supabase.from('rsvps').insert([row]);
            if (error) {
                console.error('RSVP error', error);
                alert('Maaf, gagal mengirim ucapan. Silakan coba lagi.');
                setStatus('idle');
                return;
            }
            load();
        } else {
            setBook((b) => [{ id: String(Date.now()), created_at: new Date().toISOString(), ...row }, ...b]);
            setTotal((t) => t + 1);
        }
        try {
            localStorage.setItem(storageKey, '1');
        } catch {
            /* abaikan */
        }
        setStatus('success');
        setForm((f) => ({ ...f, message: '' }));
    };

    return (
        <Stage index={STAGE.rsvp}>
            <div className="mx-auto max-w-xl px-5 pb-28 pt-24">
                <div className="space-y-10">
                    <SectionTitle eyebrow="Doa & Restu" title="Kirim Ucapan" subtitle="Konfirmasi kehadiran dan sampaikan doa terbaik Anda untuk kami." />

                    <Reveal>
                        <div className="glass px-6 py-8">
                            <AnimatePresence mode="wait">
                                {status === 'success' ? (
                                    <motion.div key="ok" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4 py-6 text-center">
                                        <div className="pulse-ring mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold">
                                            <Check size={30} />
                                        </div>
                                        <h3 className="title-serif text-3xl text-ivory">Terima Kasih</h3>
                                        <p className="text-sm text-muted">Ucapan dan konfirmasi Anda telah kami terima dengan penuh syukur.</p>
                                        <button onClick={() => setStatus('idle')} className="btn-ghost">
                                            Kirim ucapan lagi
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form key="form" onSubmit={submit} className="space-y-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                        <label className="block space-y-2">
                                            <span className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-gold">
                                                <User size={13} /> Nama
                                            </span>
                                            <input
                                                required
                                                readOnly={!!personal}
                                                value={form.name}
                                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                                placeholder="Nama Anda"
                                                className={`field ${personal ? 'cursor-not-allowed opacity-70' : ''}`}
                                            />
                                        </label>
                                        <label className="block space-y-2">
                                            <span className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-gold">
                                                <Users size={13} /> Kehadiran
                                            </span>
                                            <select value={form.attendance} onChange={(e) => setForm({ ...form, attendance: e.target.value })} className="field cursor-pointer">
                                                <option value="hadir">Saya akan hadir</option>
                                                <option value="tidak_hadir">Maaf, tidak bisa hadir</option>
                                                <option value="masih_ragu">Masih ragu</option>
                                            </select>
                                        </label>
                                        <label className="block space-y-2">
                                            <span className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-gold">
                                                <MessageSquare size={13} /> Ucapan & Doa
                                            </span>
                                            <textarea
                                                required
                                                rows={4}
                                                value={form.message}
                                                onChange={(e) => setForm({ ...form, message: e.target.value })}
                                                placeholder="Tuliskan ucapan terbaik Anda…"
                                                className="field resize-none"
                                            />
                                        </label>
                                        <button disabled={status === 'loading'} type="submit" className="btn-gold w-full">
                                            {status === 'loading' ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" /> : <Send size={15} />}
                                            Kirim Ucapan
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </Reveal>

                    <Reveal>
                        <div className="glass px-5 py-7">
                            <div className="mb-5 flex items-center justify-between border-b border-gold/15 pb-4">
                                <h3 className="title-serif flex items-center gap-2 text-2xl text-ivory">
                                    <MessageSquare size={18} className="text-gold" /> Pesan & Doa
                                </h3>
                                <span className="rounded-full border border-gold/30 px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-gold">{Math.max(total, book.length)}</span>
                            </div>
                            <div className="custom-scrollbar max-h-[26rem] space-y-3 overflow-y-auto pr-2">
                                {book.length === 0 ? (
                                    <p className="py-10 text-center text-sm italic text-muted">Belum ada ucapan. Jadilah yang pertama!</p>
                                ) : (
                                    book.map((m) => (
                                        <div key={m.id} className="space-y-1.5 rounded-2xl border border-gold/15 bg-white/[0.04] p-4">
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{m.name}</p>
                                                    <p className="mt-0.5 flex items-center gap-1.5 text-[0.58rem] uppercase tracking-widest text-muted/70">
                                                        <Clock size={10} />
                                                        {new Date(m.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                                                    </p>
                                                </div>
                                                <span
                                                    className={`rounded-full px-2.5 py-0.5 text-[0.55rem] font-semibold uppercase tracking-widest ${
                                                        m.attendance === 'hadir' ? 'bg-emerald-400/10 text-emerald-300' : m.attendance === 'masih_ragu' ? 'bg-amber-400/10 text-amber-300' : 'bg-rose-400/10 text-rose-300'
                                                    }`}
                                                >
                                                    {m.attendance === 'hadir' ? 'Hadir' : m.attendance === 'masih_ragu' ? 'Ragu' : 'Absen'}
                                                </span>
                                            </div>
                                            <p className="text-sm italic leading-relaxed text-ivory/85">&ldquo;{m.message}&rdquo;</p>
                                        </div>
                                    ))
                                )}
                                {book.length < total && (
                                    <div className="pt-2 text-center">
                                        <button type="button" onClick={loadMore} disabled={loadingMore} className="btn-ghost">
                                            {loadingMore ? (
                                                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
                                            ) : (
                                                <MessageSquare size={13} />
                                            )}
                                            Lihat ucapan lainnya ({total - book.length})
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </Stage>
    );
}

/* ------------------------------------------------------------------ */
/*  Stage 8 - Kado digital*/
/* ------------------------------------------------------------------ */
function CopyButton({ text, label }: { text: string; label: string }) {
    const [done, setDone] = useState(false);
    const copy = () => {
        navigator.clipboard?.writeText(text).catch(() => undefined);
        setDone(true);
        setTimeout(() => setDone(false), 2000);
    };
    return (
        <button onClick={copy} className="btn-gold w-full">
            <AnimatePresence mode="wait" initial={false}>
                <motion.span key={done ? 'y' : 'n'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="flex items-center gap-2">
                    {done ? <Check size={15} /> : <Copy size={15} />}
                    {done ? 'Tersalin' : label}
                </motion.span>
            </AnimatePresence>
        </button>
    );
}

export function GiftSection() {
    return (
        <Stage index={STAGE.gift}>
            <div className="mx-auto max-w-xl px-5 pb-24 pt-16">
                <div className="space-y-10">
                    <SectionTitle eyebrow="Tanda Kasih" title="Kado Digital" subtitle="Doa restu Anda adalah karunia terbesar bagi kami. Namun bila ingin memberikan tanda kasih, dapat melalui rekening berikut." />
                    <div className="space-y-5">
                        {GIFT_ACCOUNTS.map((acc) => (
                            <Reveal key={acc.number}>
                                <div className="glass space-y-5 px-6 py-8 text-center">
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                                        <Gift size={20} />
                                    </div>
                                    <p className="title-serif text-3xl uppercase tracking-[0.2em] text-ivory">{acc.bank}</p>
                                    <div className="rounded-2xl border border-gold/20 bg-black/20 py-4">
                                        <p className="font-mono text-xl tracking-[0.18em] text-gold-hi" style={{ color: 'var(--gold-hi)' }}>{acc.number}</p>
                                        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">a.n. {acc.owner}</p>
                                    </div>
                                    <CopyButton text={acc.number.replace(/\s/g, '')} label="Salin Rekening" />
                                </div>
                            </Reveal>
                        ))}
                        {GIFT_ADDRESS && (
                            <Reveal>
                                <div className="glass space-y-4 px-6 py-8 text-center">
                                    <p className="eyebrow">Kirim Kado Fisik</p>
                                    <p className="title-serif text-lg leading-relaxed text-ivory">{GIFT_ADDRESS}</p>
                                    <CopyButton text={GIFT_ADDRESS} label="Salin Alamat" />
                                </div>
                            </Reveal>
                        )}
                    </div>
                </div>
            </div>
        </Stage>
    );
}
