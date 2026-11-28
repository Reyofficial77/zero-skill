# Zero Skill

<img src="https://raw.githubusercontent.com/Reyofficial77/zero-design/main/zero/zero.png" alt="Zero Skill" />

**Zero Skill** adalah kumpulan skill terstruktur dan hemat token untuk AI coding agent (seperti Antigravity, Claude Code, Cursor, dan agent lain yang mendukung format `SKILL.md`) guna membangun website secara menyeluruh—mulai dari perencanaan produk, sistem desain, hingga implementasi kode.

## Daftar Skill

| Skill | Repositori | Deskripsi | Output Utama |
| --- | --- | --- | --- |
| **`zero-prd`** | [Reyofficial77/zero-prd](https://github.com/Reyofficial77/zero-prd) | Menyusun kebutuhan produk website, prioritas fitur (`P0`–`P2`), *acceptance criteria*, dan dokumentasi pendukung. | `PRD.md`, `README.md`, `ROADMAP.md` |
| **`zero-design`** | [Reyofficial77/zero-design](https://github.com/Reyofficial77/zero-design) | Merancang sistem desain UI/UX anti-generik (via **Figma MCP** atau generate langsung) lengkap dengan 84 template referensi. | `DESIGN.md` |
| **`zero-code`** | [Reyofficial77/zero-code](https://github.com/Reyofficial77/zero-code) | Membangun website secara langsung berdasarkan `PRD.md` dan `DESIGN.md` dengan arsitektur modular dan verifikasi satu tahap. | Kode website siap jalan |

## Alur Kerja End-to-End

```text
1. zero-prd    ──▶  Menghasilkan PRD.md (+ README.md & ROADMAP.md)
        │
        ▼
2. zero-design ──▶  Menghasilkan DESIGN.md (token warna, tipografi, layout, komponen)
        │
        ▼
3. zero-code   ──▶  Mengimplementasikan website sesuai PRD.md & DESIGN.md
```

## Cara Penggunaan

1. Clone skill yang Anda butuhkan ke folder skill AI coding agent Anda:
   ```bash
   git clone https://github.com/Reyofficial77/zero-prd.git
   git clone https://github.com/Reyofficial77/zero-design.git
   git clone https://github.com/Reyofficial77/zero-code.git
   ```
2. Mulai dengan **`zero-prd`** untuk menyusun `PRD.md` hingga disetujui.
3. Lanjutkan dengan **`zero-design`** untuk menghasilkan `DESIGN.md` yang selaras dengan `PRD.md`.
4. Jalankan **`zero-code`** untuk membangun website langsung dari `PRD.md` dan `DESIGN.md`.

## Prinsip Utama

- **Hemat Token:** Pertanyaan digabung dalam satu giliran (*single-turn*), dokumen ditulis padat dengan tabel/poin, tanpa pembacaan ulang file yang tidak berubah.
- **Anti-Generik:** Menghindari spesifikasi PRD yang samar, palet desain klise AI, maupun kode dengan *Lorem Ipsum*.
- **Siap Produksi:** Setiap tahap memiliki standar jelas dan verifikasi sebelum lanjut ke tahap berikutnya.

## Kontribusi

Kontribusi terbuka untuk seluruh skill dalam ekosistem **Zero Skill**. Silakan baca `CONTRIBUTING.md` di masing-masing repositori skill sebelum mengirim Pull Request.

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).
