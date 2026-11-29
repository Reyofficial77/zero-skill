# Roadmap — Zero Skill Landing Page

Daftar tahapan pengerjaan berdasarkan spesifikasi di [PRD.md](./PRD.md).

## Fase 1 — Setup & Fondasi
- [x] Menyetujui `PRD.md` sebagai acuan utama.
- [x] Menyusun sistem desain (`DESIGN.md`) menggunakan skill `zero-design`.
- [x] Membuat struktur folder dasar (`index.html`, `css/styles.css`, `js/main.js`, `assets/`).
- [x] Menerapkan CSS Custom Properties (token warna, tipografi, spacing) dan layout dasar sesuai `DESIGN.md`.

## Fase 2 — Fitur Inti (MVP / P0)
- [x] **F-01:** Implementasi navigasi responsif (*sticky header*, tautan anchor, menu mobile aksesibel).
- [x] **F-02:** Implementasi section Beranda (hero, proposisi nilai, CTA Fitur & GitHub).
- [x] **F-03:** Implementasi section Tentang (3 prinsip utama & alur kerja `zero-prd → zero-design → zero-code`).
- [x] **F-04:** Implementasi section Fitur (kartu `zero-prd`, `zero-design`, `zero-code` + tautan repo).
- [x] **F-05:** Implementasi blok perintah `git clone` dan fungsi salin ke clipboard dengan umpan balik status.
- [x] **F-06:** Implementasi section Kontak & Footer (tautan GitHub/Issues, lisensi MIT, form kontak statis dengan validasi sisi klien).

## Fase 3 — Polish, QA & Deployment
- [x] Uji responsivitas di viewport mobile (`360px`–`375px`), tablet (`768px`), dan desktop (`1440px`).
- [x] Audit aksesibilitas dasar WCAG AA (kontras warna, navigasi keyboard, *focus state*, atribut `aria-*`).
- [x] Lengkapi metadata SEO (title, description, Open Graph, favicon) dan cek skor Lighthouse >= 90.
- [x] Verifikasi seluruh tautan eksternal (`rel="noopener noreferrer"`) dan keamanan DOM (bebas XSS).
- [ ] Deploy ke static hosting (GitHub Pages / Cloudflare Pages / Vercel).

## Fase 4 — Pasca-MVP (P1/P2)
- [x] **F-07 (P1):** Tambahkan *scroll spy* untuk menandai tautan navigasi aktif sesuai posisi gulir.
- [x] **F-08 (P1):** Tambahkan tab/filter perintah `git clone` per skill atau semua skill sekaligus.
- [ ] **F-09 (P2):** Tambahkan toggle tema terang/gelap dengan persistensi `localStorage`.
