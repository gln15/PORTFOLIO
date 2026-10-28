# Portofolio Pribadi - Editorial Minimalist Design
*Terinspirasi oleh gaya desain estetis modern [Nana Amoako](https://www.nanaamoako.com/)*

Website portofolio statis berkinerja tinggi, berkelas editorial, modern, dan sepenuhnya interaktif dengan tipografi khas *ultra-bold sans*, floating frosted dock, dark/light mode, background wordcloud dinamis, dan 3 room interaktif (*Engineer, Hire Me, Creative*).

---

## 📸 Fitur Utama

1. **Editorial Typography & Hero Impact**:
   - Judul raksasa bergaya editorial dengan font **Syne 800** dan **Plus Jakarta Sans**.
   - Background animasi **Word Cloud / Role Tags** yang melayang halus secara dinamis.
   - Tombol *Skip intro ↓* dan indikator *Scroll to meet me*.

2. **Section "I AM A..." & Tag Interaktif**:
   - Menampilkan peran dan keahlian dalam bentuk *pill badges* yang interaktif.
   - Tombol toggle *Tap to see all ↓* untuk memperluas semua tag.

3. **Section "CURRENTLY" (Aktivitas Terkini)**:
   - Kartu 3 kolom minimalis (*Building, Creating, Learning*) dengan ikon panah diagonal `↗`.
   - Dilengkapi tanggal pembaruan otomatis (*Updated timestamp*).

4. **Section "THE MONTHLY UPDATE"**:
   - Kartu artikel/catatan bulanan dengan foto beresolusi tinggi, sinopsis singkat, dan modal *reader* interaktif untuk membaca tulisan lengkap.

5. **Section "EXPLORE ANOTHER SIDE OF ME" (The 3 Rooms)**:
   - 3 kartu vertikal sinematik:
     - `01 ENGINEER`: Portofolio software engineering, arsitektur sistem, dan proyek teknis.
     - `02 HIRE ME`: Penawaran kolaborasi, jasa konsultasi, dan master CV.
     - `03 CREATIVE`: Karya visual, fotografi, dan arahan kreatif.
   - Saat kartu diklik, modal interaktif akan terbuka menampilkan detail proyek dan layanan secara komprehensif!

6. **Floating Bottom Dock & Left Toolbar**:
   - **Dock Bawah**: Desain *frosted glass* dengan logo, status ketersediaan kerja (*green glowing dot*), tautan kamar, tombol *Hire me*, dan tombol unduh *CV*.
   - **Toolbar Kiri**: Tombol navigasi cepat (*directory drawer*), tombol jump ke Rooms & Writing, pengubah tema (**Dark Mode / Light Mode**), dan pemutar suara relaksasi (*Ambient Sound Chime* berbasis Web Audio API).

7. **Modal Interaktif & Formulir Kontak**:
   - Modal detail tiap Room.
   - Modal kontak *"Hire Me"* untuk pesan langsung / kolaborasi.
   - Modal pembaca artikel bulanan.
   - Notifikasi Toast instan saat berlangganan newsletter atau mengubah tema.

---

## 🚀 Cara Menjalankan Portofolio

Karena proyek ini menggunakan arsitektur web statis murni (HTML5, Vanilla CSS3, dan Modern JavaScript), Anda dapat langsung menjalankannya tanpa perlu menginstal dependensi apa pun:

### Cara 1: Langsung Buka di Browser
Cukup klik ganda file `index.html` di File Explorer, atau seret file `index.html` ke Google Chrome / Edge / browser pilihan Anda.

### Cara 2: Menjalankan Server Lokal (Disarankan)
Jika Anda menggunakan terminal (PowerShell atau Command Prompt) di dalam folder proyek ini:

```bash
# Menggunakan Python
python -m http.server 3000

# Atau menggunakan Node.js npx
npx serve
```
Kemudian buka browser Anda di `http://localhost:3000`.

---

## 🛠️ Panduan Kustomisasi (Mengubah Data Menjadi Milik Anda)

Semua data portofolio sudah dipusatkan di file **[`scripts/config.js`](file:///c:/Users/Glen/OneDrive/Dokumen/KULIAH/portfolio/scripts/config.js)** agar Anda dapat mengubahnya dengan sangat mudah tanpa merusak tampilan CSS atau HTML.

### 1. Mengubah Nama, Bio, dan Lokasi
Buka file `scripts/config.js` lalu ubah bagian `profile`:
```javascript
profile: {
  fullName: "Nama Lengkap Anda",
  shortName: "NAMA",
  tagline: "Welcome to my little corner of the internet.",
  motto: "Mastermind. Doer.",
  bioDescription: "Deskripsi singkat tentang siapa Anda...",
  location: "Bandung, Indonesia",
  cvUrl: "assets/cv-sample.pdf",
  currentYear: 2026,
}
```

### 2. Mengubah Daftar Tag / Keahlian
Ubah array `roles` di `scripts/config.js`. Tag-tag ini akan otomatis tampil di animasi background hero dan di bagian *“I AM A...”*:
```javascript
roles: [
  "Software engineer",
  "Full-stack engineer",
  "UI/UX designer",
  "Product builder",
  "Photographer",
  // Tambahkan keahlian Anda di sini...
]
```

### 3. Mengubah Aktivitas Terkini (*Currently*)
Ubah bagian `currently` di `scripts/config.js`:
```javascript
currently: {
  lastUpdated: "2026-10-28",
  items: [
    { category: "BUILDING", title: "Nama Proyek yang Sedang Dibuat", link: "https://github.com/..." },
    { category: "CREATING", title: "Karya / Aktivitas Kreatif", link: "https://..." },
    { category: "LEARNING", title: "Topik yang Sedang Dipelajari", link: "https://..." }
  ]
}
```

### 4. Mengubah Tulisan Bulanan (*The Monthly Update*)
Ubah bagian `monthlyUpdate` di `scripts/config.js` untuk mengganti judul, kutipan singkat (*excerpt*), dan cerita lengkapnya (*fullStory*).

### 5. Mengubah Konten 3 Kamar (*The 3 Rooms*)
Ubah objek `rooms` di `scripts/config.js` untuk mengatur teks dan daftar proyek (*highlights*) pada room **01 Engineer**, **02 Hire Me**, dan **03 Creative**.

### 6. Mengganti Siluet Foto & Foto Pribadi Anda
Website ini memiliki fitur **Typographic Silhouette Matrix** yang membentuk siluet wajah/tubuh Anda dari 30 kata sifat yang Anda tentukan:
- **`assets/images/user-silhouette.jpg`**: Gambar siluet kontras tinggi (siluet hitam dengan latar terang). Gambar ini digunakan oleh canvas sebagai *masking template* untuk membentuk kata-kata menjadi siluet Anda.
- **`assets/images/user-portrait.jpg`**: Foto asli potret Anda. Foto ini akan muncul dengan transisi halus (*reveal transition*) saat kursor diarahkan ke siluet atau saat tombol *"Reveal Portrait ✦"* ditekan.

> **Tips:** Cukup ganti file `user-silhouette.jpg` dan `user-portrait.jpg` dengan foto Anda sendiri (pertahankan rasio aspek 3:4 untuk hasil terbaik), dan sistem canvas secara otomatis akan langsung menyesuaikan bentuk siluetnya!

### 7. Mengganti Kata Sifat / Karakter
Semua kata sifat dikelompokkan rapi di `scripts/config.js` pada bagian `traits`:
- **Academic & Technical**:
  `Analytical, Logical, Innovative, Inquisitive, Tech-savvy, Problem-solving, Research-oriented, Detail-oriented, Computational, Algorithmic, Critical-thinking, Data-driven, Methodical, Adaptable, Collaborative`
- **Personal & Character**:
  `Ambitious, Curious, Persistent, Resilient, Independent, Strategic, Creative, Introspective, Visionary, Determined, Romantic, Thoughtful, Open-minded, Growth-oriented, Passionate`

Anda dapat menambah, mengurangi, atau mengganti kata-kata tersebut kapan saja di [`scripts/config.js`](file:///c:/Users/Glen/OneDrive/Dokumen/KULIAH/portfolio/scripts/config.js).

### 8. Mengganti Foto Proyek & CV
Semua gambar lain tersimpan di folder `assets/images/`:
- `monthly-update.jpg`: Foto sampul untuk The Monthly Update.
- `room-engineer.jpg`: Foto latar belakang untuk Room 01 (Engineer).
- `room-hire.jpg`: Foto latar belakang untuk Room 02 (Hire Me).
- `room-creative.jpg`: Foto latar belakang untuk Room 03 (Creative).
- `assets/cv-sample.pdf`: File CV yang dapat diunduh.

---

## 📁 Struktur Berkas

```
portfolio/
├── index.html              # Struktur semantik utama & komponen UI
├── README.md               # Dokumentasi panduan lengkap
├── styles/
│   └── main.css            # Sistem desain, tipografi, tema Dark/Light, responsive
├── scripts/
│   ├── config.js           # PUSAT KONFIGURASI DATA (Nama, Teks, Proyek, Link)
│   └── app.js              # Logika interaktif, modal, theme switch, ambient audio
└── assets/
    ├── cv-sample.pdf       # File placeholder CV
    └── images/
        ├── monthly-update.jpg # Foto artikel bulanan
        ├── room-engineer.jpg  # Kartu Room 01
        ├── room-hire.jpg      # Kartu Room 02
        └── room-creative.jpg  # Kartu Room 03
```

---

Dibuat dengan dedikasi pada keindahan visual, performa tinggi, dan kemudahan kustomisasi.
