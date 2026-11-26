-- =====================================================================
--  Setup database ucapan (RSVP) untuk SEMUA undangan.
--  Jalankan SEKALI di Supabase: Dashboard > SQL Editor > New query > Run.
--  Aman dijalankan ulang. Ucapan tiap pasangan dipisah lewat kolom `couple`
--  (diisi dari WEDDING_ID di src/constants.ts masing-masing undangan).
-- =====================================================================

create table if not exists public.rsvps (
    id          uuid primary key default gen_random_uuid(),
    couple      text not null,
    name        text not null,
    attendance  text not null default 'hadir',
    message     text not null default '',
    created_at  timestamptz not null default now()
);

-- Jika tabel sudah ada dari versi lama (tanpa kolom couple)
alter table public.rsvps add column if not exists couple text;
update public.rsvps set couple = 'lama' where couple is null;

create index if not exists rsvps_couple_created_idx on public.rsvps (couple, created_at desc);

-- ---------------------------------------------------------------------
--  Keamanan (Row Level Security):
--  tamu (anon) hanya boleh MEMBACA & MENAMBAH ucapan, tidak bisa
--  mengubah/menghapus. Panjang teks dibatasi agar tidak disalahgunakan.
-- ---------------------------------------------------------------------
alter table public.rsvps enable row level security;

grant usage on schema public to anon;
grant select, insert on public.rsvps to anon;

drop policy if exists "tamu baca ucapan" on public.rsvps;
create policy "tamu baca ucapan" on public.rsvps
    for select to anon using (true);

drop policy if exists "tamu kirim ucapan" on public.rsvps;
create policy "tamu kirim ucapan" on public.rsvps
    for insert to anon with check (
        char_length(couple) between 1 and 60
        and char_length(name) between 1 and 80
        and char_length(message) <= 1000
        and attendance in ('hadir', 'tidak_hadir', 'masih_ragu')
    );
