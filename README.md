# Premium Wedding Invitation

Website undangan pernikahan digital bergaya elegant minimalist, editorial, dan romantic luxury. Dibangun dengan React, Vite, dan Tailwind CSS.

## Menjalankan website

1. Install Node.js (versi LTS).
2. Extract folder ZIP.
3. Buka terminal pada folder proyek.
4. Jalankan:

```bash
npm install
npm run dev
```

5. Buka alamat lokal yang ditampilkan Vite (biasanya `http://localhost:5173`).

Untuk membuat versi siap hosting:

```bash
npm run build
```

File website hasil build akan berada di folder `dist`.

## Mengedit data undangan

Semua konten utama dapat diedit di:

`src/weddingData.js`

Di file ini, ubah:
- Nama lengkap dan nama panggilan kedua mempelai.
- Nama orang tua dan akun sosial.
- Tanggal dan jam countdown.
- Kutipan/ayat.
- Cerita dan milestone.
- Jadwal akad dan resepsi.
- Agenda acara.
- Foto galeri dan foto mempelai.
- Dress code.
- Rekening bank dan QRIS.
- Alamat, tautan Google Maps, dan embed map.
- Nomor WhatsApp RSVP / tautan Google Form.
- URL musik.

### Format tanggal countdown
Gunakan format ISO lokal: `YYYY-MM-DDTHH:MM:SS`, misalnya `2027-06-20T08:00:00`.

### RSVP
Isi `rsvpWhatsApp` dengan nomor WhatsApp tujuan, format internasional tanpa tanda plus, misalnya `6281234567890`. Setelah submit, formulir akan membuka WhatsApp dengan pesan RSVP yang sudah disusun.

Alternatifnya, isi `googleFormUrl` dengan URL Google Form. Untuk menyimpan respons langsung ke Google Sheets/database tanpa membuka aplikasi lain, diperlukan backend atau layanan form eksternal.

### Foto
Ganti URL gambar pada `weddingData.js`. Untuk file lokal, simpan foto di `public/assets/`, lalu gunakan path seperti `/assets/foto-pengantin.jpg`.

### Musik
Simpan file musik di `public/assets/`, lalu isi `musicUrl`, misalnya `/assets/musik.mp3`. Musik baru bisa diputar setelah pengunjung menekan tombol musik karena kebijakan autoplay browser.

### QRIS
Simpan gambar QRIS di `public/assets/`, lalu isi `gift.qrisImage`, misalnya `/assets/qris.png`.

## Catatan
- Data nama, tanggal, rekening, lokasi, dan foto bawaan merupakan placeholder/contoh. Ganti sebelum dipublikasikan.
- Foto demo diambil dari URL Unsplash dan memerlukan koneksi internet.
- Google Fonts juga memerlukan koneksi internet.
- Peta memakai Google Maps Embed URL; sesuaikan lokasi dan URL sesuai venue sebenarnya.
