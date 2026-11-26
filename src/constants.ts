/**
 * ============================================================
 * WEDDING 3D TEMPLATE CONFIG  -  "Celestial Atrium"
 * ============================================================
 * Satu-satunya file yang perlu diubah untuk setiap pelanggan/mempelai baru.
 * Ganti data di bawah ini + file gambar/musik di folder `public/`,
 * lalu deploy. Tidak perlu mengubah komponen sama sekali.
 *
 * Tips: tanggal ditulis dalam format ISO (YYYY-MM-DD) dan jam (HH:mm).
 * Nama hari & bulan (Sabtu, Desember, dst) dibuat otomatis, jadi tidak
 * akan pernah salah hari.
 * ============================================================
 */

// --- 1. DATA MEMPELAI PRIA ---
export const GROOM = {
    name: 'Adi Kurniadi',
    nickname: 'Adi',
    father: 'Bapak Elta',
    mother: 'Ibu Yuliastini (Almh)',
    instagram: 'https://instagram.com/adikurniawan4070',
};

// --- 2. DATA MEMPELAI WANITA ---
export const BRIDE = {
    name: 'Lize Syukrawati, S.Sos',
    nickname: 'Lize',
    father: 'Bapak Aminalis',
    mother: 'Ibu Asna Wati',
    instagram: 'https://instagram.com/watilize',
};

// --- 3. JADWAL ACARA ---
// Tambah / hapus item sesuka hati (minimal 1). Urutkan dari yang paling awal.
// Hitung mundur otomatis mengikuti acara PERTAMA (index 0).
export const EVENTS = [
    {
        title: 'Akad Nikah',
        dateISO: '2026-12-04',
        timeStart: '09:00',
        timeEnd: 'Selesai',
        location: 'Mesjid Nurul Huda',
        address: 'Jorong Taratak Teleng, Nagari Sariak Alahan Tigo, Kec. Hiliran Gumanti',
        maps: 'https://maps.app.goo.gl/CoqZAENV3BcfwTeVA',
    },
    {
        title: 'Resepsi',
        dateISO: '2026-12-06',
        timeStart: '10:00',
        timeEnd: 'Selesai',
        location: 'Kediaman Mempelai Pria',
        address: 'Jl. Kaciek, Jorong Talang Timur, Nagari Talang Babungo, Kec. Hiliran Gumanti',
        maps: 'https://maps.app.goo.gl/wmfMSG4s7adCBNzs6',
    },
];

// --- 4. CERITA CINTA ---
// Satu bab per blok, dipisah baris kosong. Baris pertama blok = judul bab,
// baris berikutnya = isi cerita.
export const LOVE_STORY = `Awal yang Tak Terduga
Dahulu, kami hanyalah dua orang asing yang melangkah di jalur masing-masing—dengan cerita, luka, dan harapan yang belum saling bertaut.

Pertemuan di Alahan Panjang
Lalu Tuhan menuliskan skenario-Nya di Alahan Panjang. Lewat pertemuan yang begitu sederhana, tanpa rencana yang rumit, namun justru meninggalkan jejak yang paling dalam. Sejak saat itu, udara yang sejuk terasa punya arti baru.

Bertumbuh Bersama
Kami tidak sekadar berjalan berdampingan, tetapi saling belajar memahami, bertumbuh menjadi versi terbaik diri sendiri, dan menguatkan di hari-hari yang tidak selalu mudah.

Memilih untuk Menetap
Hingga akhirnya kami sadar: cinta yang paling menenangkan bukanlah cinta yang datang sekadar untuk singgah, melainkan cinta yang memilih untuk pulang dan menetap—selamanya.`;

// --- 5. GALERI FOTO ---
// Undangan ini tanpa galeri (hanya foto mempelai pria & wanita di atas).

// --- 6. KADO DIGITAL / REKENING ---
export const GIFT_ACCOUNTS = [
    { bank: 'DANA', number: '083874335939', owner: 'Adi Kurniadi' },
];
// Alamat pengiriman kado fisik (kosongkan '' jika tidak dipakai)
export const GIFT_ADDRESS = '';

// --- 7. HASHTAG ---
export const HASHTAG = '#AdiLizeWedding';

/**
 * Label pasangan di database (kolom `couple` pada tabel `rsvps`).
 * Ucapan hanya disimpan & ditampilkan untuk label ini, sehingga undangan lain
 * yang memakai database yang sama tidak tercampur. WAJIB unik per undangan.
 */
export const WEDDING_ID = 'adi-lize';

// --- 8. JUDUL TAB BROWSER & SEO ---
export const SITE_TITLE = `Undangan Pernikahan ${GROOM.nickname} & ${BRIDE.nickname}`;
export const SITE_DESCRIPTION = `The Wedding of ${GROOM.nickname} & ${BRIDE.nickname} - Undangan Digital`;

// --- 9. KALIMAT PEMBUKA & AYAT/KUTIPAN ---
export const INTRO_TEXT = 'Atas Rahmat Allah SWT, kami bermaksud menyelenggarakan pernikahan kami';
export const RELIGIOUS_QUOTE =
    'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.';
export const RELIGIOUS_QUOTE_SOURCE = 'QS. Ar-Rum: 21';

// --- 10. MUSIK LATAR ---
export const MUSIC_URL = '/music/wedding-music.mp3';

// --- 11. KREDIT STUDIO (tampil kecil di footer) ---
export const STUDIO_CREDIT = {
    name: 'Commitly.id',
    instagram: 'https://instagram.com/commitly.id',
    whatsapp: 'https://wa.me/6288271445556',
    whatsappDisplay: '0882-7144-5556',
};

// --- 12. TURUNAN OTOMATIS (jangan diubah) ---
export const GROOM_NAME = GROOM.name;
export const BRIDE_NAME = BRIDE.name;
// Hitung mundur menuju Resepsi (06 Desember)
export const COUNTDOWN_TARGET = `${EVENTS[1].dateISO}T${EVENTS[1].timeStart}:00+07:00`; // WIB
