# Personal Page — Glen David Hadiono (103012400106)
## Tugas 1: Personal Page dan Aplikasi Bersama (Pra-UTS Komputasi Awan)

Repositori dan arsip ini memuat **Personal Page individu** milik Glen David Hadiono yang telah terintegrasi dengan standarisasi penamaan, konfigurasi identitas, dan skema routing untuk **Aplikasi Bersama Kelompok (Pra-UTS)**.

---

## 1. Identitas Mahasiswa & Server Node

- **Nama**: Glen David Hadiono
- **NIM**: 103012400106
- **Kelas**: IF-48-05
- **Program Studi**: S1 Informatika — Telkom University
- **Node Route ID**: `m1`
- **Konfigurasi Identitas**: Terpusat pada file [`identity.php`](./identity.php)

---

## 2. Struktur Direktori Mandiri (`personal/`)

Struktur folder ini sesuai dengan spesifikasi resmi pada `Petunjuk_Tugas_1.pdf` dan siap di-deploy langsung baik pada server lokal (XAMPP/WAMP) maupun Cloud VM (GCP Compute Engine):

```text
personal/
├── index.php                  # Halaman utama Personal Page + Banner + Slot Embed Aplikasi Bersama
├── identity.php               # Konfigurasi identitas mahasiswa lokal (MEMBER_ROUTE, MEMBER_NAMA, MEMBER_NIM)
├── cv.pdf                     # Curriculum Vitae resmi Glen David Hadiono
├── favicon.png                # Favicon personal page
├── logo.jpeg                  # Logo personal page
├── site.webmanifest           # Web app manifest
├── config/                    # Konfigurasi basis data
│   ├── .htaccess              # Proteksi web server: "Require all denied"
│   ├── db.example.php         # Template kredensial untuk pengumpulan arsip ZIP
│   └── db.php                 # File kredensial database lokal aktif
├── app/                       # SLOT ROUTING APLIKASI BERSAMA KELOMPOK
│   ├── index.php              # Titik masuk aplikasi bersama (mendukung tampilan mandiri & embed)
│   ├── partials/served_by.php # Banner identitas wajib: "Anda dilayani oleh laman <nama> (<NIM>)"
│   ├── lib/db.php             # Helper koneksi database PDO modular
│   └── sql/schema.sql         # Skema basis data dasar (kelompok_db)
├── styles/                    # Stylesheet personal page (main.css)
├── scripts/                   # Interaksi JavaScript personal page
├── fonts/                     # Tipografi & webfont lokal
├── images/                    # Aset grafis, portofolio, dan potret
├── logo/                      # Variasi badge & aset logo
├── assets/                    # Folder aset pendukung dan fallback
├── engineer/                  # Sub-halaman showcase Engineer
├── creative/                  # Sub-halaman showcase Creative
├── hire/                      # Sub-halaman Hire Me & CV Viewer
└── work/                      # Sub-halaman Katalog Lengkap Portofolio
```

---

## 3. Integrasi & Kesiapan Routing Aplikasi Bersama (`app/`)

Semua routing menuju aplikasi bersama telah dipertahankan dan dihubungkan secara konsisten menggunakan **path relatif**:

1. **Banner Identitas Node**:
   - Dimuat secara dinamis melalui `require_once __DIR__ . '/app/partials/served_by.php'`.
   - Menampilkan teks: `Anda dilayani oleh laman Glen David Hadiono (103012400106)`.
   - Dilengkapi fallback otomatis jika file belum di-load.

2. **Frame Tersemat (Embed)**:
   - Personal page menyematkan aplikasi bersama pada bagian `#guestbook` menggunakan iframe:
     ```html
     <iframe src="./app/index.php?embed=1" title="Aplikasi Bersama Kelompok"></iframe>
     ```

3. **Tautan Navigasi Mandiri**:
   - Menu Quick Access, Dock Bar, dan Footer mengarahkan pengunjung ke halaman penuh aplikasi bersama di `./app/index.php`.
   - Sub-halaman (seperti `engineer/`) mengarahkan ke `../app/`.

4. **Kesiapan Pengembangan From Scratch**:
   - Saat tim kelompok menyelesaikan pembuatan aplikasi bersama baru, cukup lakukan `git clone` atau salin seluruh file aplikasi kelompok ke dalam direktori `app/` ini. Seluruh navigasi dan banner di personal page akan langsung terintegrasi tanpa perlu mengubah kode halaman personal.

---

## 4. Cara Menjalankan Secara Lokal

1. Salin atau ekstrak folder `personal/` ke direktori web server:
   - **XAMPP Windows**: `C:\xampp\htdocs\personal\`
   - **WAMP Windows**: `C:\wamp64\www\personal\`
2. Pastikan service **Apache** dan **MySQL** aktif pada XAMPP Control Panel.
3. Akses melalui browser:
   - Personal Page: `http://localhost/personal/`
   - Aplikasi Bersama: `http://localhost/personal/app/`

