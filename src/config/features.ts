export type PlaygroundMode = 'hidden' | 'static-info' | 'live';

/**
 * Pengaturan mode fitur Playground untuk hosting statis (GitHub Pages):
 * - 'hidden'      : Menyembunyikan menu & tombol Playground dari navigasi (direkomendasikan saat tanpa server WebSocket).
 * - 'static-info' : Menampilkan halaman Playground dengan pengumuman bahwa fitur multiplayer sedang nonaktif.
 * - 'live'        : Aktif otomatis apabila VITE_WS_URL diatur ke alamat server WebSocket aktif.
 */
export const PLAYGROUND_MODE: PlaygroundMode = import.meta.env.VITE_WS_URL
  ? 'live'
  : 'hidden';
