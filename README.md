# Zero Skill

<img src="zero-design/zero/zero.png"></img>

**Zero Skill** adalah kumpulan skill terstruktur dan hemat token untuk AI coding agent (seperti Antigravity, Claude Code, Cursor, dan agent lain yang mendukung format `SKILL.md`) guna membangun website secara menyeluruh—mulai dari perencanaan produk, sistem desain, hingga implementasi kode.

## Daftar Skill

| Skill | Deskripsi | Output Utama |
| --- | --- | --- |
| [**`zero-prd`**](zero-prd/) | Menyusun kebutuhan produk website, prioritas fitur (`P0`–`P2`), *acceptance criteria*, dan dokumentasi pendukung. | `PRD.md`, `README.md`, `ROADMAP.md` |
| [**`zero-design`**](zero-design/) | Merancang sistem desain UI/UX anti-generik (via **Figma MCP** atau generate langsung) lengkap dengan 84 template referensi. | `DESIGN.md` |
| [**`zero-code`**](zero-code/) | Membangun website secara langsung berdasarkan `PRD.md` dan `DESIGN.md` dengan arsitektur modular dan verifikasi satu tahap. | Kode website siap jalan |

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

## Struktur Direktori

```text
zero-skill/
├── README.md          # Dokumentasi utama koleksi skill
├── LICENSE            # Lisensi MIT
├── zero-prd/          # Skill penyusunan PRD & dokumentasi proyek
│   ├── SKILL.md
│   ├── README.md
│   ├── CONTRIBUTING.md
│   ├── LICENSE
│   └── zero/
├── zero-design/       # Skill perancangan sistem desain UI/UX (+ 84 template)
│   ├── SKILL.md
│   ├── README.md
│   ├── CONTRIBUTING.md
│   ├── LICENSE
│   ├── template/
│   └── zero/
└── zero-code/         # Skill implementasi website dari PRD.md & DESIGN.md
    ├── SKILL.md
    ├── README.md
    ├── CONTRIBUTING.md
    ├── LICENSE
    └── zero/
```

## Cara Penggunaan

1. Pasang atau arahkan AI coding agent Anda ke direktori `zero-skill/` (atau pilih subfolder skill yang dibutuhkan).
2. Mulai dengan **`zero-prd`** untuk menyusun `PRD.md` hingga disetujui.
3. Lanjutkan dengan **`zero-design`** untuk menghasilkan `DESIGN.md` yang selaras dengan `PRD.md`.
4. Jalankan **`zero-code`** untuk membangun website langsung dari `PRD.md` dan `DESIGN.md`.

## Prinsip Utama

- **Hemat Token:** Pertanyaan digabung dalam satu giliran (*single-turn*), dokumen ditulis padat dengan tabel/poin, tanpa pembacaan ulang file yang tidak berubah.
- **Anti-Generik:** Menghindari spesifikasi PRD yang samar, palet desain klise AI, maupun kode dengan *Lorem Ipsum*.
- **Siap Produksi:** Setiap tahap memiliki standar jelas dan verifikasi sebelum lanjut ke tahap berikutnya.

## Kontribusi

Kontribusi terbuka untuk seluruh skill di repositori ini. Silakan baca panduan kontribusi di masing-masing folder skill (`CONTRIBUTING.md`) sebelum mengirim Pull Request.

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).
