# Undangan Pernikahan — Alfarisqi Aji & Nayla Putri Ramadhany Anwar

Website undangan pernikahan digital bertema elegan, romantis, dengan sentuhan
adat Jawa modern (nuansa maroon–hitam–emas). Full responsive untuk desktop,
tablet, dan HP.

## Struktur Folder

```
wedding-invitation/
├── index.html          -> Halaman utama (semua section undangan)
├── css/
│   └── style.css       -> Semua styling & animasi
├── js/
│   └── script.js       -> Semua interaktivitas (countdown, musik, dll)
├── assets/
│   ├── images/          -> Foto-foto (saat ini masih placeholder)
│   └── audio/
│       └── BACA-INI.txt -> Petunjuk menambahkan musik latar
└── README.md
```

## Cara Menjalankan di VS Code dengan Live Server

1. **Buka folder project**
   Buka VS Code, lalu pilih `File > Open Folder...` dan arahkan ke folder
   `wedding-invitation`.

2. **Install ekstensi Live Server** (jika belum ada)
   - Klik ikon Extensions di sidebar kiri (atau tekan `Ctrl+Shift+X`).
   - Cari **"Live Server"** (dibuat oleh Ritwick Dey).
   - Klik **Install**.

3. **Jalankan website**
   - Klik kanan pada file `index.html` di sidebar VS Code.
   - Pilih **"Open with Live Server"**.
   - Browser akan otomatis terbuka di alamat seperti
     `http://127.0.0.1:5500/index.html`.
   - Setiap perubahan pada file akan otomatis ter-refresh di browser.

4. **Berhenti**
   Klik tombol **"Port: 5500"** di pojok kanan bawah VS Code untuk mematikan
   Live Server.

> Alternatif tanpa VS Code: cukup buka file `index.html` langsung dua kali
> klik di file explorer (namun beberapa browser membatasi fitur tertentu
> saat dibuka via `file://`, jadi Live Server tetap direkomendasikan).

## Yang Perlu Anda Lengkapi (Placeholder)

| Bagian | Lokasi File | Keterangan |
|---|---|---|
| Foto utama (Hero) | `assets/images/hero-couple.svg` | Ganti dengan foto asli (disarankan format .jpg, rasio potret) |
| Foto pengantin pria | `assets/images/groom.svg` | Ganti dengan foto asli |
| Foto pengantin wanita | `assets/images/bride.svg` | Ganti dengan foto asli |
| 4 foto galeri | `assets/images/gallery-1.svg` s.d. `gallery-4.svg` | Ganti dengan 4 foto asli |
| QRIS | `assets/images/qris.svg` | Ganti dengan gambar kode QRIS asli |
| Musik latar | `assets/audio/backsound.mp3` | Tambahkan file MP3 Anda (lihat `BACA-INI.txt`) |
| Nomor rekening | `index.html` bagian `<section id="gift">` | Ganti nomor & nama bank sesuai data asli |

**Cara mengganti foto:** cukup timpa (replace) file dengan nama yang sama
di folder `assets/images/`, atau ganti nama file baru lalu sesuaikan atribut
`src="..."` pada tag `<img>` di `index.html`. Format `.jpg`/`.png`/`.webp`
semuanya bisa dipakai.

## Fitur yang Sudah Berfungsi

- Halaman **Opening** dengan tombol "Buka Undangan" + animasi fade.
- **Hero section** dengan foto, nama, tanggal, dan **countdown** real-time
  menuju 05 September 2026, 09:00 WIB.
- Section **Bride & Groom**, **Our Story** (timeline), **Wedding Event**
  (dengan tombol "Lihat Lokasi" ke Google Maps asli Anda), **Gallery**,
  **Wedding Gift** (salin nomor rekening + QRIS), **Ucapan & Doa**
  (buku tamu interaktif), dan **Closing**.
- **Navbar** responsif dengan hamburger menu di HP, otomatis highlight
  menu sesuai section yang sedang dilihat.
- **Musik latar** yang bisa dinyalakan/dimatikan (tombol nada di pojok
  kanan bawah), otomatis mulai diputar begitu tombol "Buka Undangan"
  ditekan.
- **Smooth scrolling** & animasi **fade-in saat scroll** di semua section.
- Tombol **kembali ke atas** (pojok kiri bawah, muncul setelah scroll).
- Tombol **Bagikan Undangan** (memakai fitur share bawaan HP, atau
  otomatis menyalin tautan di desktop).
- **Buku ucapan**: pengunjung bisa menulis ucapan & doa, langsung tampil
  di daftar (tersimpan selama halaman belum di-refresh — untuk ucapan yang
  tersimpan permanen ke semua pengunjung, dibutuhkan backend/database
  terpisah, misalnya Google Sheets/Firebase, yang bisa ditambahkan
  kemudian).

## Menambahkan Nama Tamu di Link Undangan (Opsional)

Anda bisa mengirim link berbeda ke tiap tamu agar nama mereka muncul di
halaman pembuka, dengan menambahkan parameter `?to=` di akhir URL, contoh:

```
https://domain-anda.com/index.html?to=Bapak%20Budi%20Santoso
```

Spasi pada nama diganti `%20`.

## Deploy ke Internet (Opsional)

Setelah selesai diedit, Anda bisa meng-upload folder ini secara gratis ke:
- **Netlify** (drag & drop folder di app.netlify.com)
- **Vercel**
- **GitHub Pages**

sehingga undangan bisa dibagikan lewat link tanpa perlu hosting berbayar.
