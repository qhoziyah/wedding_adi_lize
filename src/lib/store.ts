/**
 * State bersama antara DOM (teks/section) dan scene 3D.
 * Sengaja berupa objek mutable biasa (bukan React state) supaya dibaca
 * setiap frame oleh useFrame tanpa memicu re-render.
 */
export const sceneState = {
    /** Posisi "stage" kontinu (0 = hero, 1 = mempelai pria, dst) - sudah dihaluskan */
    stage: 0,
    /** Undangan sudah dibuka (0 -> 1, dianimasikan di scene) */
    open: 0,
    /** Waktu (detik, clock scene) saat undangan dibuka; -1 = belum */
    openedAt: -1,
    /** Flag mentah dari DOM */
    isOpen: false,
    /** Pointer ternormalisasi -1..1 */
    pointer: { x: 0, y: 0 },
    /** Target pointer mentah dari event (dihaluskan menjadi `pointer` di CameraRig) */
    pointerTarget: { x: 0, y: 0 },
    /** Kualitas grafis 0 (hemat) .. 2 (penuh) */
    quality: 2,
};

/** Jumlah stage (harus sama dengan jumlah <Stage> pada halaman) */
export const STAGE_COUNT = 9;

// Undangan ini tanpa galeri foto (hanya 2 foto mempelai).
export const STAGE = {
    hero: 0,
    groom: 1,
    bride: 2,
    events: 3,
    countdown: 4,
    story: 5,
    rsvp: 6,
    gift: 7,
    finale: 8,
} as const;

/** Bobot 0..1 seberapa "aktif" sebuah stage saat ini (1 = tepat di stage itu) */
export function stageWeight(index: number): number {
    return Math.max(0, 1 - Math.abs(sceneState.stage - index));
}

// Bantu debugging di console browser: window.__scene
if (typeof window !== 'undefined') (window as unknown as { __scene: typeof sceneState }).__scene = sceneState;
