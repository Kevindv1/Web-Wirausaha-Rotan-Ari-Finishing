# Ari Finishing — Panduan Website

## Cara Menjalankan Website

Cukup buka file `index.html` langsung di browser (double-click), atau gunakan Live Server di VS Code.

**Tidak perlu server, tidak perlu backend, tidak perlu database.**

---

## Struktur File

```
PROJEK BUAT MAMA/
├── index.html          ← Halaman utama website
├── style.css           ← Semua CSS / tampilan
├── script.js           ← Semua JavaScript / interaktivitas
└── assets/
    └── images/         ← Letakkan foto produk di sini
```

---

## Konfigurasi Nomor WhatsApp

Buka file `script.js` dan ubah baris ini:

```js
const CONFIG = {
  WA_NUMBER: '62XXXXXXXXXX', // <-- GANTI DENGAN NOMOR ASLI
  BRAND_NAME: 'Ari Finishing',
};
```

Format nomor: **internasional tanpa tanda + dan tanpa 0 di awal**
- Contoh nomor `0812-3456-7890` → tulis `628123456789`

---

## Mengganti Foto

Letakkan foto di folder `assets/images/` dengan nama file berikut:

### Foto Hero
- `hero-produk.jpg` — foto produk unggulan untuk bagian atas

### Foto Produk (Katalog)
- `kursi-klasik.jpg`
- `sofa-2-dudukan.jpg`
- `kursi-makan.jpg`
- `meja-kopi.jpg`
- `meja-makan.jpg`
- `meja-sudut.jpg`
- `kursi-kepompong.jpg`
- `ayunan-teras.jpg`
- `keranjang.jpg`
- `tudung-lampu.jpg`
- `pot-rotan.jpg`
- `custom.jpg`

### Foto Proses Produksi
- `proses-01-bahan.jpg` — pemilihan bahan rotan
- `proses-02-rangka.jpg` — pembentukan rangka
- `proses-03-anyam.jpg` — proses penganyaman
- `proses-04-amplas.jpg` — pengamplasan
- `proses-05-finishing.jpg` — proses finishing
- `proses-06-qc.jpg` — pemeriksaan kualitas

### Foto Before-After
- `ba-1-sebelum.jpg` dan `ba-1-sesudah.jpg` — kursi
- `ba-2-sebelum.jpg` dan `ba-2-sesudah.jpg` — meja kopi
- `ba-3-sebelum.jpg` dan `ba-3-sesudah.jpg` — keranjang
- `ba-4-sebelum.jpg` dan `ba-4-sesudah.jpg` — ayunan

### Galeri Hasil Pekerjaan
- `galeri-01.jpg` sampai `galeri-08.jpg`

### Workshop
- `workshop.jpg` — foto workshop / bengkel

---

## Mengganti Informasi Bisnis

Cari teks berikut di `index.html` dan ganti dengan informasi asli:

| Placeholder | Ganti dengan |
|---|---|
| `[TAHUN] thn` | Tahun pengalaman usaha (misal: `10 thn`) |
| `[JUMLAH]+` | Jumlah produk selesai (misal: `500+`) |
| `[NOMOR WA ANDA]` | Nomor WA yang tampil di halaman |
| `[Nama Jalan / Desa / RT RW]` | Alamat workshop lengkap |
| `[Jam buka] – [Jam tutup]` | Jam operasional (misal: `08.00 – 17.00`) |
| `[Buka/Tutup atau jam khusus]` | Info hari Minggu |
| Link Google Maps | Ganti `https://maps.google.com` dengan link Maps asli |
| Testimoni `[Nama Pelanggan]` | Ulasan nyata dari pelanggan |

---

## Menambah Produk Baru

Buka `script.js` dan tambahkan item baru di array `PRODUK`:

```js
{
  id: 'nama-id-produk',       // ID unik, huruf kecil, pakai tanda -
  kategori: 'kursi',          // kursi | meja | ayunan | dekorasi | custom
  nama: 'Nama Produk',
  deskripsi: 'Deskripsi singkat produk.',
  ukuran: '60 × 60 × 90 cm',
  finishing: 'Natural, Cokelat',
  foto: 'assets/images/nama-file.jpg',
},
```

---

## Menambah Foto Galeri Baru

Tambahkan item baru di array `GALERI` di `script.js`:

```js
{ foto: 'assets/images/galeri-09.jpg', caption: 'Keterangan foto' },
```

---

## Optimasi Ukuran Foto

- Gunakan format **JPG atau WebP**
- Ukuran rekomendasi: **800×600 px** untuk produk, **1200×800 px** untuk hero
- Kompres foto sebelum upload menggunakan [squoosh.app](https://squoosh.app)
