# Portofolio Fabiano Putra Pratama

Website portofolio pribadi siswa TKJ SMKN 1 Blitar, dibuat dengan HTML, CSS, Bootstrap 5, dan JavaScript.

## Struktur berkas

```
index.html      halaman utama
style.css       tampilan
script.js       perilaku halaman + pengaturan (CONFIG)
img/            semua foto dan gambar
README.md       catatan proyek
```

## Catatan pengerjaan

### 8 Desember 2026

**1. Foto pada bagian "Proyek pilihan saya"**
- Menambahkan foto pada tiap proyek:
  - Aplikasi Kasir Sederhana: `img/proyek-kasir.png`
  - Simulasi Topologi Jaringan: `img/proyek-topologi.png`
  - Website Portofolio Pribadi: `img/proyek-portofolio.png`
- Foto tampil sebagai thumbnail di sisi kiri judul proyek. Di HP, foto berada di atas teks.
- Foto dikecilkan (lebar 190px, tinggi maksimal 110px) dan memakai `object-fit: contain` agar tampil utuh tanpa terpotong.
- Garis tepi foto dibuat lebih tipis, dan jarak antarproyek dirapatkan.
- File yang diubah: `index.html`, `style.css`.

**2. Piagam baru: Perkemahan Pramuka Garuda Jatim 2024**
- Menambahkan piagam peserta Perkemahan Pramuka Garuda 2024 golongan Penggalang, mewakili Kwarcab Kota Blitar.
- Kegiatan: 2–5 November 2024, Bumi Perkemahan Coban Rondo, Kabupaten Malang.
- Gambar: `img/piagam-garuda-jatim-2024.jpeg`. Bisa diperbesar dan ikut dalam geseran kiri-kanan di pratinjau.

**3. Tombol suka (👍) pada kartu piagam**
- Setiap kartu piagam punya tombol suka beserta jumlahnya. Klik sekali untuk suka, klik lagi untuk batal.
- Data suka disimpan di `localStorage` peramban pengunjung, jadi jumlahnya tidak dijumlahkan antar-pengunjung.
- Untuk jumlah suka bersama, diperlukan layanan penyimpanan tambahan (misalnya Firebase atau Supabase).
- File yang diubah: `index.html`, `style.css`, `script.js` (bagian nomor 11).

**4. Formulir kirim pesan diaktifkan**
- Alamat email tujuan sudah diisi pada `CONFIG.email` di `script.js`.
- Cara kerja: setelah pengunjung menekan "Kirim pesan", aplikasi email mereka terbuka dengan isi sudah terisi, lalu pengunjung menekan kirim.
- Untuk pengiriman langsung tanpa membuka aplikasi email, isi `CONFIG.formEndpoint` dengan alamat Formspree (`https://formspree.io/f/xxxxxxx`). Formspree dipakai lebih dulu, email menjadi cadangan.

## Hal yang masih bisa dilengkapi

- [ ] Isi tautan sosial dan proyek di `CONFIG.links` pada `script.js` (GitHub, LinkedIn, Instagram, WhatsApp, CV, tautan proyek). Tautan yang kosong otomatis disembunyikan.
- [ ] Sesuaikan deskripsi proyek kasir: screenshot menunjukkan aplikasi web, sedangkan teksnya masih menyebut program konsol Java.
- [ ] Ganti `img/proyek-portofolio.png` dengan screenshot website portofolio sendiri (saat ini berupa referensi dari Dribbble).
- [ ] Pasang Formspree agar pesan masuk langsung ke inbox.

## Cara pakai

1. Taruh `index.html`, `style.css`, `script.js`, dan folder `img/` dalam satu folder.
2. Buka `index.html` di peramban untuk melihat hasilnya.
3. Untuk menayangkan secara online, unggah seluruh folder ke GitHub Pages, Netlify, atau layanan hosting statis lainnya.