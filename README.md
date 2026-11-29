# Zero Skill Landing Page

Website landing page statis berbasis Vanilla HTML, CSS, dan JavaScript yang memperkenalkan ekosistem **Zero Skill** ([github.com/Reyofficial77/zero-skill](https://github.com/Reyofficial77/zero-skill))—kumpulan skill terstruktur dan hemat token (`zero-prd`, `zero-design`, `zero-code`) untuk AI coding agent.

- **Spesifikasi Produk:** [PRD.md](./PRD.md)
- **Sistem Desain:** [DESIGN.md](./DESIGN.md)
- **Rencana Pengerjaan:** [ROADMAP.md](./ROADMAP.md)

## Fitur Utama (MVP / P0)

- Navigasi responsif (*sticky header* & menu mobile) untuk Beranda, Tentang, Fitur, dan Kontak.
- Section **Beranda** (hero, proposisi nilai, dan CTA ke Fitur & GitHub).
- Section **Tentang** (konsep Zero Skill, 3 prinsip utama, dan alur kerja `zero-prd → zero-design → zero-code`).
- Section **Fitur** (rincian `zero-prd`, `zero-design`, `zero-code` beserta tautan repositori).
- Blok perintah instalasi `git clone` dengan tombol salin ke clipboard.
- Section **Kontak** & Footer (tautan GitHub/Issues, lisensi MIT, dan formulir kontak statis dengan validasi sisi klien).

## Tech Stack & Struktur Folder

- **Tech Stack:** Vanilla HTML5, CSS3, JavaScript (ES6+), Static Hosting (GitHub Pages / Cloudflare Pages / Vercel).
- **Rencana Struktur Folder:**

```text
zero-skill-landing-page/
├── index.html          # Halaman utama (Beranda, Tentang, Fitur, Kontak)
├── css/
│   └── styles.css      # Token desain (dari DESIGN.md) & gaya responsif
├── js/
│   └── main.js         # Menu mobile, copy clipboard, validasi form, scroll spy
├── assets/             # Ikon, ilustrasi/gambar pendukung, favicon
├── PRD.md              # Spesifikasi produk (single source of truth)
├── DESIGN.md           # Sistem desain (menyusul via zero-design)
├── ROADMAP.md          # Checklist tahapan pengerjaan
└── README.md           # Dokumentasi proyek
```

## Cara Menjalankan Lokal

Proyek ini 100% statis dan **tidak memerlukan variabel lingkungan (`.env`)** maupun proses *build*.

1. Clone atau buka direktori proyek ini.
2. Jalankan server statis lokal (pilih salah satu):
   ```bash
   # Menggunakan Node.js (npx)
   npx serve .

   # Atau menggunakan Python
   python -m http.server 8080
   ```
3. Buka browser dan akses URL lokal yang ditampilkan (misalnya `http://localhost:8080`), atau buka berkas `index.html` secara langsung.
