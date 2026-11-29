# PRD — Zero Skill Landing Page

## 1. Ringkasan & Tujuan
- **Produk:** Website landing page statis untuk memperkenalkan ekosistem **Zero Skill** ([github.com/Reyofficial77/zero-skill](https://github.com/Reyofficial77/zero-skill))—kumpulan skill terstruktur dan hemat token (`zero-prd`, `zero-design`, `zero-code`) bagi AI coding agent berformat `SKILL.md`.
- **Masalah & Solusi:** Developer yang menggunakan AI coding agent sering kesulitan menemukan dokumentasi terpusat yang jelas tentang alur kerja *end-to-end* Zero Skill dan cara mulai menggunakannya. Landing page ini menyajikan penjelasan produk, rincian fitur tiap skill, alur kerja, perintah instalasi cepat, serta jalur kontak/kontribusi dalam satu halaman yang mudah diakses.
- **Target Metrik Sukses:**
  - Pengunjung memahami 3 skill utama dan alur kerja `zero-prd → zero-design → zero-code` dalam <= 30 detik.
  - Pengunjung dapat menyalin perintah `git clone` atau menuju repositori GitHub dalam <= 2 klik dari Beranda.
  - Waktu muat halaman (*First Contentful Paint*) < 1,5 detik pada koneksi 4G standar dan skor Lighthouse Performance >= 90.

## 2. Target Pengguna & Peran
| Peran | Deskripsi | Hak Akses Utama |
| --- | --- | --- |
| Pengunjung Publik | Developer, desainer, atau pengguna AI coding agent (Antigravity, Claude Code, Cursor, dll.) yang ingin mengenal dan memasang Zero Skill. | Membaca seluruh konten halaman, menavigasi antarbagian, menyalin perintah instalasi, membuka tautan repositori GitHub, dan menggunakan bagian Kontak. |

## 3. Ruang Lingkup (Scope)
- **In-Scope (MVP):**
  - Landing page statis 1 halaman (*single-page*) dengan 4 bagian utama: **Beranda**, **Tentang**, **Fitur**, dan **Kontak**.
  - Navigasi responsif (*sticky navbar* + menu mobile) dengan tautan *anchor* dan indikator bagian aktif.
  - Penjelasan ekosistem Zero Skill, prinsip utama (Hemat Token, Anti-Generik, Siap Produksi), dan diagram alur kerja 3 tahap (`zero-prd` → `zero-design` → `zero-code`).
  - Kartu rincian fitur untuk masing-masing skill (`zero-prd`, `zero-design`, `zero-code`) beserta tautan langsung ke repositori GitHub dan tombol salin perintah `git clone`.
  - Bagian Kontak statis berisi tautan repositori/GitHub Issues, panduan kontribusi, dan formulir pesan dengan validasi sisi klien (*client-side*) serta aksi `mailto:` / umpan balik lokal tanpa backend.
- **Out-of-Scope (Ditunda):**
  - Backend, database, autentikasi pengguna, CMS, atau pengiriman email sisi server (*server-side*).
  - Dokumentasi interaktif penuh (*docs site* multi-halaman) dan *live playground* AI agent.
  - Multi-bahasa (i18n) otomatis dan analitik/pelacakan pihak ketiga.

## 4. Sitemap & Alur Utama
- **Struktur Halaman (Single-Page dengan Anchor Navigation):**
  - `/#beranda` (**Beranda**): Hero section, proposisi nilai singkat, CTA utama ke GitHub & bagian Fitur, serta ringkasan cepat cara pasang.
  - `/#tentang` (**Tentang**): Latar belakang masalah, penjelasan konsep Zero Skill, 3 prinsip utama (Hemat Token, Anti-Generik, Siap Produksi), dan visualisasi alur kerja `zero-prd → zero-design → zero-code`.
  - `/#fitur` (**Fitur**): Daftar lengkap 3 skill (`zero-prd`, `zero-design`, `zero-code`) mencakup fungsi, output utama, tautan repo, serta blok kode perintah `git clone` yang dapat disalin.
  - `/#kontak` (**Kontak**): Tautan langsung ke GitHub Repository & GitHub Issues untuk pertanyaan/kontribusi, serta formulir kontak statis (validasi sisi klien + `mailto:` / status konfirmasi).
- **Alur Inti:**
  1. `Pengunjung buka Beranda → Baca proposisi nilai → Klik CTA "Lihat Fitur" → Gulir halus ke #fitur → Salin perintah git clone atau klik tautan repositori GitHub.`
  2. `Pengunjung buka Beranda → Klik "Tentang" di navigasi → Pahami alur kerja 3 tahap → Lanjut ke #fitur atau #kontak.`
  3. `Pengunjung buka #kontak → Pilih tautan GitHub Issues atau isi form pesan (nama, email, pesan) → Validasi lolos → Membuka klien email (mailto:) atau menampilkan konfirmasi.`

## 5. Spesifikasi Fitur
| ID | Fitur | Prioritas | Deskripsi Singkat | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| F-01 | Navigasi Responsif | P0 | Header tetap (*sticky*) dengan tautan ke Beranda, Tentang, Fitur, Kontak, CTA GitHub, serta tombol menu *hamburger* pada layar mobile (`< 768px`). | Klik setiap tautan menggulir halus ke bagian terkait; pada layar `< 768px` menu dapat dibuka/ditutup via klik atau tombol `Esc` dengan atribut `aria-expanded` yang akurat. |
| F-02 | Section Beranda (Hero) | P0 | Menampilkan judul utama, deskripsi singkat Zero Skill, kompatibilitas AI coding agent (`SKILL.md`), CTA utama ("Mulai / Lihat Fitur") dan CTA sekunder ("Buka GitHub"). | Seluruh elemen hero terbaca jelas di viewport mobile (`375px`) hingga desktop (`1440px`) tanpa *horizontal overflow*; tautan GitHub membuka tab baru dengan `rel="noopener noreferrer"`. |
| F-03 | Section Tentang & Alur Kerja | P0 | Menjelaskan tujuan Zero Skill, 3 prinsip utama (Hemat Token, Anti-Generik, Siap Produksi), dan alur kerja 3 langkah (`zero-prd` → `zero-design` → `zero-code`). | Ketiga prinsip dan 3 tahap alur kerja tampil berurutan dengan output masing-masing (`PRD.md`, `DESIGN.md`, kode siap jalan) dan tersusun rapi vertikal di mobile serta horizontal/grid di desktop. |
| F-04 | Section Fitur (Daftar 3 Skill) | P0 | Menampilkan kartu fitur untuk `zero-prd`, `zero-design`, dan `zero-code` lengkap dengan deskripsi, poin keunggulan, output utama, dan tautan ke masing-masing repositori GitHub. | Ketiga kartu tampil dengan data akurat sesuai repositori `Reyofficial77/zero-skill`; setiap tautan repo valid dan mengarah ke URL masing-masing skill. |
| F-05 | Blok Instalasi & Salin Perintah | P0 | Menampilkan cuplikan perintah `git clone` untuk memasang skill beserta tombol "Salin" (*Copy to Clipboard*). | Klik tombol salin menyalin perintah ke clipboard melalui `navigator.clipboard.writeText` (dengan fallback jika tidak didukung) dan mengubah label tombol menjadi "Tersalin!" selama 2 detik. |
| F-06 | Section Kontak & Footer | P0 | Menampilkan informasi kontak/kontribusi (tautan repo utama, GitHub Issues, lisensi MIT) dan formulir pesan statis (Nama, Email, Pesan). | Submit form dengan input kosong atau format email tidak valid menampilkan pesan error spesifik per kolom; input valid memicu aksi `mailto:` dan menampilkan status konfirmasi tanpa *reload* halaman. |
| F-07 | Sorotan Navigasi Aktif (*Scroll Spy*) | P1 | Menandai item navigasi sesuai section yang sedang terlihat saat pengunjung menggulir halaman. | Saat pengguna menggulir ke `#beranda`, `#tentang`, `#fitur`, atau `#kontak`, tautan navigasi terkait otomatis mendapat status aktif (`aria-current="location"`). |
| F-08 | Filter/Tab Detail Perintah Skill | P1 | Memungkinkan pengunjung memilih perintah `git clone` untuk semua skill sekaligus atau per skill (`zero-prd`, `zero-design`, `zero-code`). | Klik tab/pilihan skill memperbarui isi blok kode dan teks yang disalin tombol Copy secara langsung tanpa *reload*. |
| F-09 | Toggle Tema Terang/Gelap | P2 | Opsi mengganti tema tampilan dan menyimpannya di `localStorage` (menghormati preferensi `prefers-color-scheme`). | Klik tombol toggle mengubah tema secara instan dan preferensi tetap tersimpan saat halaman dimuat ulang. |

## 6. Sumber Konten & Data
- **Sifat Website:** 100% statis (tanpa backend, tanpa database, tanpa autentikasi, tanpa API eksternal saat runtime).
- **Sumber Konten:** Seluruh copywriting, daftar skill, tautan repositori (`Reyofficial77/zero-skill`, `zero-prd`, `zero-design`, `zero-code`), prinsip utama, dan lisensi (MIT) bersumber langsung dari repositori resmi Zero Skill dan disimpan langsung di berkas HTML/JS statis.

## 7. Kebutuhan Non-Fungsional & Tech Stack
- **Tech Stack:**
  - **Frontend:** Vanilla HTML5 semantik, CSS3 (CSS Custom Properties / Flexbox / Grid), Vanilla JavaScript (ES6+, tanpa framework & tanpa build tool wajib).
  - **Target Deployment:** Static hosting (GitHub Pages, Cloudflare Pages, atau Vercel).
- **Standar Kualitas:**
  - **Responsivitas:** *Mobile-first*, mendukung lebar layar `360px` (mobile), `768px` (tablet), hingga `1440px+` (desktop) tanpa *horizontal scroll*.
  - **Aksesibilitas:** Memenuhi WCAG 2.1 AA (kontras warna memadai, navigasi keyboard penuh, *focus-visible*, struktur heading berjenjang `h1`–`h3`, atribut `aria-*` pada menu mobile & tombol interaktif).
  - **Performa:** Tanpa dependensi eksternal berat; target skor Lighthouse Performance, Accessibility, Best Practices, dan SEO masing-masing >= 90.
  - **SEO Dasar:** Meta `title`, `description`, Open Graph (`og:title`, `og:description`, `og:url`), favicon, dan HTML semantik (`header`, `nav`, `main`, `section`, `footer`).
  - **Keamanan:** Seluruh tautan eksternal menggunakan `target="_blank" rel="noopener noreferrer"`; tidak menyisipkan input pengguna ke `innerHTML` (mencegah XSS).
- **Keterkaitan Desain:** Sistem desain (warna, tipografi, spacing, dan komponen) akan disusun pada tahap berikutnya di `DESIGN.md` menggunakan skill `zero-design`.
