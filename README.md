# PetCoin — Virtual Pet & Arcade (Static Edition)

PetCoin adalah game web merawat hewan virtual dengan ekonomi ganda, 3 mini-game penghasil Coin, serta sistem progres harian yang berjalan 100% di browser (**statis**, data tersimpan otomatis di `localStorage`) — siap di-host gratis di **GitHub Pages** dengan custom domain `petcoin.web.id`.

---

## Fitur Utama

1. **Ekonomi Ganda (2 Mata Uang)**
   - **Treat (`🍪`)** — Diperoleh dari merawat hewan (elus combo, beri makan di Kitchen, bermain di Closet & Play, mandi 3 langkah di Bathroom, dan tidur di Bedroom). Digunakan untuk **mengadopsi hewan baru**.
   - **Coin (`🪙`)** — Diperoleh dari bermain Mini Game. Digunakan untuk **membeli gaya rambut, aksesori, dan mainan** di Toko.
2. **5 Hewan Koleksi & 4 Ruangan Interaktif**
   - Mochi (Cat), Gajah (Elephant), Barnaby (Bear), Boba (Rabbit), dan Chiki (Chicken).
   - Kitchen, Closet & Play, Bathroom (`Sabun → Shower → Handuk`), dan Bedroom.
3. **3 Mini Game Arcade & Misi Harian**
   - Tangkap Koin, Cocokkan Kartu, dan Lempar Tangkap.
   - Bonus Check-In Harian (Streak 7 Hari), 3 Misi Harian, dan 8 Lencana Kolektor.

---

## Pengaturan Fitur Playground (WebSocket)

Karena hosting statis (GitHub Pages) tidak menjalankan server WebSocket, perilaku Playground diatur lewat `src/config/features.ts` (`PLAYGROUND_MODE`):

- `'hidden'` *(default)* — Menyembunyikan menu & tombol Playground dari navigasi sehingga seluruh website terasa bersih dan 100% fungsional tanpa fitur yang mati.
- `'static-info'` — Tetap menampilkan menu Playground dengan halaman pemberitahuan bahwa fitur multiplayer sedang beristirahat.
- `'live'` — Aktif otomatis jika environment variable `VITE_WS_URL` diisi (misal `VITE_WS_URL=wss://ws.petcoin.web.id/ws`) saat build.

---

## Deploy ke GitHub Pages (`petcoin.web.id`)

Proyek ini sudah dilengkapi:
- `public/CNAME` berisi `petcoin.web.id`
- `public/.nojekyll`
- `.github/workflows/deploy.yml` untuk build & deploy otomatis setiap `git push` ke branch `main`.

### Langkah Setup di GitHub & DNS

1. **Aktifkan GitHub Pages**
   - Buka repository di GitHub → **Settings** → **Pages**.
   - Pada **Build and deployment → Source**, pilih **GitHub Actions**.
2. **Atur DNS Domain `petcoin.web.id`** (di panel registrar domain / Cloudflare):
   - Tambahkan 4 **A Record** untuk root domain (`@` / `petcoin.web.id`) ke IP GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - *(Opsional)* Tambahkan **CNAME Record** untuk `www` mengarah ke `ranggawaridat.github.io`.
   - Jika memakai Cloudflare, matikan dulu proxy (DNS Only / abu-abu) saat verifikasi SSL pertama kali, atau gunakan mode SSL **Full (strict)**.
3. **Verifikasi Custom Domain**
   - Kembali ke **Settings → Pages → Custom domain**, pastikan terisi `petcoin.web.id` dan centang **Enforce HTTPS** setelah sertifikat aktif.

---

## Development Lokal

```bash
npm install
npm run dev       # Jalankan dev server statis di http://localhost:3000
npm run build     # Build produksi statis ke folder dist/
npm run preview   # Preview hasil build statis
```
