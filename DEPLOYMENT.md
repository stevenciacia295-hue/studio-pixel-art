# Panduan Deploy Cloudflare Pages

Proyek ini adalah situs statis Vite + React. Tidak ada server, database, atau environment variable yang wajib diisi.

## Opsi 1: Connect to Git (disarankan)

1. Inisialisasi repository Git dan push proyek ini ke GitHub atau GitLab.
2. Buka Cloudflare Dashboard: https://dash.cloudflare.com
3. Pilih **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Pilih repository yang berisi proyek ini.
5. Isi pengaturan build:

   | Pengaturan | Nilai |
   | --- | --- |
   | Framework preset | Vite |
   | Root directory | `studio-pixel-art` jika repository bukan folder ini langsung, jika tidak kosongkan |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Node version | 20 atau lebih baru |

6. Biarkan environment variable kosong.
7. Klik **Save and Deploy**.
8. Setelah deploy, buka URL yang diberikan Cloudflare dan uji langsung `/pesan-aset-khusus`. Rute harus tetap menampilkan halaman karena `public/_redirects` sudah disalin ke `dist/_redirects`.

## Opsi 2: Upload manual

1. Jalankan di folder proyek:

   ```bash
   npm run build
   ```

2. Buka Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Unggah seluruh isi folder `dist`, bukan folder induknya.
4. Nama project bebas, misalnya `studio-pixel-art`.
5. Deploy dan uji rute langsung seperti pada Opsi 1.

## Sebelum deploy ke produksi

- Ganti semua placeholder di `src/config/site.ts` dengan nama studio, nomor WhatsApp, dan email final.
- Ganti `PLACEHOLDER` di `src/data/portfolio.json`, `src/data/packages.json`, dan `src/data/services.json` dengan karya serta deskripsi asli.
- Isi URL itch.io yang valid di `src/data/packages.json` agar tombol **Beli di itch.io** menjadi tautan aktif.
- Ganti `PLACEHOLDER, ganti dengan karya asli` pada komponen placeholder dengan aset pixel art asli.
- Jalankan ulang:

  ```bash
  npm run lint && npm run test && npm run build
  ```

## Catatan

- Tidak ada skrip analitik atau pihak ketiga.
- `public/_redirects` berisi `/* /index.html 200` untuk SPA routing.
- `robots.txt`, favicon, dan metadata dasar sudah termasuk di build.
- Jika custom domain ditambahkan, perbarui metadata/Open Graph di `index.html` dan `src/hooks/useDocumentMeta.ts` sesuai domain final.
