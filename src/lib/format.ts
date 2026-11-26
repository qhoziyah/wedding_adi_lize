/** Format tanggal ISO (YYYY-MM-DD) ke bahasa Indonesia, mis. "Sabtu, 19 Desember 2026". */
export function formatDateID(dateISO: string): string {
    const [y, m, d] = dateISO.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    }).format(date);
}

/** Pecah tanggal ISO menjadi bagian-bagian untuk tampilan besar. */
export function dateParts(dateISO: string) {
    const [y, m, d] = dateISO.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('id-ID', o).format(date);
    return {
        weekday: fmt({ weekday: 'long' }),
        day: fmt({ day: '2-digit' }),
        month: fmt({ month: 'long' }),
        year: String(y),
    };
}

export function formatTime(start: string, end: string): string {
    const s = `${start.replace(':', '.')} WIB`;
    return /^\d/.test(end) ? `${s} - ${end.replace(':', '.')} WIB` : `${s} - ${end}`;
}
