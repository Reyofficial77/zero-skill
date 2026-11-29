# DESIGN.md — Zero Skill Landing Page

## 1. Arah Desain & Identitas Visual
- **Inspirasi & Gaya:** Minimalis, tenang, dan elegan terinspirasi **Vercel** (garis batas 1px presisi, ritme grid 4px, tipografi geometris dengan *negative tracking*, label teknis monospaced), diadaptasi ke **Dark Mode** dengan satu aksen solid **biru muda**.
- **Proporsi Warna (60-30-10):**
  - **60% Dominan:** Latar belakang gelap *tinted obsidian* (`#0B0E13`) — menghindari hitam murni `#000000`.
  - **30% Sekunder:** Permukaan kartu/panel (`#11161E`, `#161C26`), teks netral lembut (`#F0F4F8`, `#9AA6B8`), dan garis batas *hairline* (`#212936`).
  - **10% Aksen:** Biru muda solid (`#60B4FF`) untuk CTA utama, tautan aktif, *focus ring*, dan sorotan kode/alur — tanpa gradien pelangi atau *neon glow* ungu-cyan.

## 2. Token Warna (Dark Mode Default)

| Kategori | CSS Variable | Hex / Nilai | Fungsi | Rasio Kontras (vs `#0B0E13`) |
| --- | --- | --- | --- | --- |
| Background | `--bg-canvas` | `#0B0E13` | Latar belakang utama halaman | — |
| Surface | `--bg-surface` | `#11161E` | Kartu fitur, panel form, navbar | — |
| Surface Elevated | `--bg-elevated` | `#161C26` | Hover kartu, blok kode, input fokus | — |
| Text Primary | `--text-primary` | `#F0F4F8` | Judul & teks isi utama | `17.5:1` (AAA) |
| Text Secondary | `--text-secondary` | `#9AA6B8` | Subjudul, deskripsi, nav tidak aktif | `7.5:1` (AAA) |
| Text Muted | `--text-muted` | `#748299` | Placeholder, caption, footer sekunder | `4.9:1` (AA) |
| Accent Primary | `--accent-primary` | `#60B4FF` | CTA utama, tautan, indikator aktif | `8.6:1` (AAA) |
| Accent Hover | `--accent-hover` | `#82C5FF` | Status hover tombol/tautan aksen | `10.4:1` (AAA) |
| Accent Active | `--accent-active` | `#3D9DF5` | Status tekan (*pressed*) | `6.7:1` (AA+) |
| Accent Soft | `--accent-soft` | `rgba(96, 180, 255, 0.12)` | Latar badge, tab aktif, sorotan halus | — |
| On Accent | `--text-on-accent` | `#08111B` | Teks di atas tombol `--accent-primary` | `8.7:1` (vs `#60B4FF`) |
| Border Hairline | `--border-subtle` | `#212936` | Garis batas 1px kartu, divider, input | — |
| Border Strong | `--border-strong` | `#334054` | Border hover & pembatas penekanan | — |
| Semantic Success | `--status-success` | `#4ADE80` | Status "Tersalin!" & konfirmasi form | `11.2:1` (AAA) |
| Semantic Error | `--status-error` | `#F87171` | Pesan validasi error formulir | `7.2:1` (AAA) |

> **Catatan Pasca-MVP (`F-09` Light Mode Opsional):** Jika toggle tema diaktifkan di fase lanjutan, gunakan `--bg-canvas: #F8FAFC`, `--bg-surface: #FFFFFF`, `--text-primary: #0F172A`, `--text-secondary: #475569`, `--accent-primary: #0284C7`, `--border-subtle: #E2E8F0`.

## 3. Tipografi

- **Font Sans (Utama):** `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif` (Google Fonts bobot `400, 500, 600`; aktifkan `font-feature-settings: "cv02", "cv03", "cv04", "cv11"` untuk nuansa geometris ala Geist).
- **Font Mono (Teknis):** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` (bobot `400, 500`) — khusus *eyebrow* section, blok perintah `git clone`, dan label nama skill (`zero-prd`, `zero-design`, `zero-code`).
- **Prinsip:** Judul menggunakan *sentence-case* (bukan *ALL CAPS*), bobot maksimal `600` (tenang & presisi), dan *letter-spacing* negatif pada ukuran display.

| Token | Elemen | Ukuran (Mobile → Desktop) | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- |
| `--type-h1` | Hero `<h1>` | `36px` → `52px` (`clamp(2.25rem, 5vw, 3.25rem)`) | `600` | `1.08` | `-0.04em` |
| `--type-h2` | Judul Section `<h2>` | `26px` → `34px` (`clamp(1.625rem, 3vw, 2.125rem)`) | `600` | `1.2` | `-0.03em` |
| `--type-h3` | Judul Kartu `<h3>` | `20px` (`1.25rem`) | `600` | `1.3` | `-0.02em` |
| `--type-lead` | Paragraf Pembuka | `17px` → `18px` | `400` | `1.6` | `0` |
| `--type-body` | Teks Isi (`body`) | `15px` → `16px` | `400` | `1.6` | `0` |
| `--type-sm` | Nav, Deskripsi Kartu, Form | `14px` (`0.875rem`) | `400` / `500` | `1.5` | `-0.01em` |
| `--type-eyebrow` | Label Section (Mono) | `12px` (`0.75rem`) | `500` | `1.4` | `0.06em` (uppercase mono) |
| `--type-code` | Blok Perintah & Inline Code | `13px` (`0.8125rem`) | `400` | `1.6` | `0` |

## 4. Spacing, Radius & Elevasi

- **Skala Spacing (Kelipatan 4px):**
  `--space-1: 4px` · `--space-2: 8px` · `--space-3: 12px` · `--space-4: 16px` · `--space-6: 24px` · `--space-8: 32px` · `--space-12: 48px` · `--space-16: 64px` · `--space-24: 96px`
- **Padding Section:** Mobile `64px 16px` · Desktop `96px 24px` (Hero: `96px 16px 72px` → `136px 24px 96px`).
- **Border Radius:**
  - `--radius-sm: 6px` (input form, tombol navigasi, tombol salin kode)
  - `--radius-md: 10px` (kartu fitur, kartu prinsip, blok terminal)
  - `--radius-lg: 14px` (panel kontak/container besar)
  - `--radius-pill: 9999px` (tombol CTA hero, badge skill, tab filter)
- **Elevasi & Bayangan (Hairline-First):**
  - `--shadow-card`: `0 1px 2px rgba(0, 0, 0, 0.35), 0 8px 24px -12px rgba(0, 0, 0, 0.45)` + border `1px solid var(--border-subtle)`.
  - `--shadow-hover`: `0 4px 16px -4px rgba(0, 0, 0, 0.55)` + border `1px solid var(--border-strong)`.
  - `--focus-ring`: `0 0 0 2px var(--bg-canvas), 0 0 0 4px var(--accent-primary)`.

## 5. Layout, Grid & Responsivitas (*Mobile-First*)

- **Container Maksimum:** `1120px` (terpusat, *gutter* horizontal `16px` mobile / `24px` tablet & desktop).
- **Breakpoint:**
  - **Mobile (Default):** `< 640px` — 1 kolom, menu hamburger full-width dropdown, CTA stack vertikal atau wrap rapi.
  - **Tablet (`>= 640px`):** Grid 2 kolom untuk prinsip/kontak, CTA sejajar horizontal.
  - **Desktop (`>= 960px`):** Navigasi penuh horizontal, 3 kolom sejajar untuk kartu 3 prinsip & 3 skill (`zero-prd`, `zero-design`, `zero-code`), alur kerja horizontal 3 tahap dengan konektor panah, section Kontak 2 kolom (info GitHub kiri, form kanan).
- **Struktur Section (`PRD.md`):**
  1. **Header (`64px` sticky):** Logo teks/ikon `Zero Skill` kiri, tautan `#beranda`, `#tentang`, `#fitur`, `#kontak` tengah, tombol CTA `GitHub` kanan (kolaps ke tombol menu mobile `< 768px`).
  2. **`#beranda` (Hero):** Terpusat (*single-column* max `760px`), *eyebrow badge* mono (`SKILL.md Ecosystem`), `<h1>`, subjudul, baris 2 CTA (`Lihat Fitur` + `Buka GitHub`), dan pratinjau singkat perintah `git clone` di bawahnya; latar memiliki pendaran radial biru muda sangat tipis (`rgba(96, 180, 255, 0.07)`) di bagian atas tanpa gradien mencolok.
  3. **`#tentang` (Tentang & Alur Kerja):** Header section rata kiri, grid 3 kartu prinsip (*Hemat Token*, *Anti-Generik*, *Siap Produksi*), diikuti blok diagram alur kerja 3 tahap (`01 zero-prd` → `02 zero-design` → `03 zero-code`) beserta output masing-masing.
  4. **`#fitur` (Fitur 3 Skill & Instalasi):** Grid 3 kartu skill (`zero-prd`, `zero-design`, `zero-code`) dengan badge output, poin fitur, dan tautan repositori; di bawahnya blok terminal instalasi (`git clone`) lengkap dengan tab pilihan (`Semua` / per skill untuk `F-08`) dan tombol `Salin` (`F-05`).
  5. **`#kontak` (Kontak & Footer):** Layout 2 kolom (kiri: ajakan kontribusi, tautan GitHub Repo & Issues, lisensi MIT; kanan: formulir statis Nama, Email, Pesan dengan validasi sisi klien). Footer minimalis 1 baris di bawah border hairline.

## 6. Spesifikasi Komponen & Status Interaksi

| Komponen | Default | Hover | Active | Focus (`:focus-visible`) | Disabled |
| --- | --- | --- | --- | --- | --- |
| **Button Primary (Pill)** | Bg `--accent-primary`, teks `--text-on-accent`, tinggi `44px`, padding `0 22px` | Bg `--accent-hover`, `translateY(-1px)` | Bg `--accent-active`, `translateY(0)` | `--focus-ring` | Opacity `0.45`, `cursor: not-allowed` |
| **Button Secondary (Pill)** | Bg `--bg-surface`, teks `--text-primary`, border `1px solid --border-subtle`, tinggi `44px` | Bg `--bg-elevated`, border `--border-strong` | Bg `--bg-canvas` | `--focus-ring` | Opacity `0.45`, `cursor: not-allowed` |
| **Nav Link** | Teks `--text-secondary`, padding `8px 12px`, radius `--radius-sm` | Teks `--text-primary`, bg `rgba(255,255,255,0.04)` | Teks `--accent-primary` (`aria-current="location"` + indikator titik/garis halus) | `--focus-ring` | — |
| **Skill / Info Card** | Bg `--bg-surface`, border `1px solid --border-subtle`, padding `24px`, radius `--radius-md` | Border `--border-strong`, `--shadow-hover`, `translateY(-2px)` | — | `--focus-ring` (pada link di dalam kartu) | — |
| **Code Block & Copy Btn** | Container `--bg-elevated`, border `--border-subtle`, teks mono `--type-code`; tombol salin ghost `32px` | Tombol border `--border-strong`, teks `--text-primary` | Status tersalin: teks & border `--status-success` ("Tersalin!") selama 2 detik | `--focus-ring` | — |
| **Form Input / Textarea** | Bg `--bg-canvas`, teks `--text-primary`, border `1px solid --border-subtle`, tinggi `44px` (input), radius `--radius-sm` | Border `--border-strong` | — | Border `--accent-primary`, ring `0 0 0 3px var(--accent-soft)` | Bg `--bg-surface`, opacity `0.5` |
| **Form Error State** | Border `--status-error`, pesan teks `13px` warna `--status-error` tepat di bawah kolom | — | — | Ring `rgba(248, 113, 113, 0.25)` | — |

## 7. Transisi & Aksesibilitas Gerak
- **Durasi & Kurva:** Interaksi mikro (hover tombol, kartu, input, navigasi) menggunakan `180ms cubic-bezier(0.2, 0.8, 0.2, 1)`.
- **Scroll Reveal Halus:** Section/kartu muncul dengan transisi `opacity` (`0 → 1`) dan `translateY(12px → 0)` berdurasi `400ms` satu kali via `IntersectionObserver`.
- **Reduced Motion:** Wajib mematikan seluruh animasi/transisi gerak saat `@media (prefers-reduced-motion: reduce)` aktif.
- **Target Sentuh:** Seluruh tombol, tautan navigasi mobile, dan input memiliki tinggi minimal `44px` di layar sentuh.
