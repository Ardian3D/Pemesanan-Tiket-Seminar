# FUTUREWAVE 2026

Demo pemesanan tiket seminar. Aplikasi React/Vite statis; tidak membutuhkan Node.js, PHP, MySQL, file .env, Gemini, ataupun kredensial di hosting. Pembayaran bersifat simulasi. Pesanan, data formulir, kursi, dan check-in tersimpan di browser yang sama dan tidak sinkron. Gunakan data contoh saja pada demo publik.

## Lokal

1. Siapkan Node.js sesuai persyaratan Vite yang terkunci. Instal dependensi dengan npm ci.
2. Jalankan npm run dev dan buka http://localhost:3000/kelompok5/.
3. Cek tipe dengan npm run lint. Bangun dengan npm run build. Folder dist/ berisi hasil build.

## cPanel

1. Cadangkan file lama di public_html/kelompok5/ sebelum penggantian; jangan mengubah folder kelompok lain atau akar public_html. Apabila domain memakai document root lain, gunakan direktori yang dipetakan ke URL tersebut.
2. Unggah dan ekstrak kelompok5-deploy.zip di direktori itu. Hasil yang benar: public_html/kelompok5/index.html dan public_html/kelompok5/assets/. Jangan unggah folder dist/ atau repositori sebagai lapisan tambahan. Pindahkan atau hapus ZIP dari direktori publik setelah ekstraksi.
3. Buka https://appsz.my.id/kelompok5/. Jika halaman sambutan cPanel masih muncul, periksa document root dan penempatan file, lalu coba /kelompok5/index.html langsung. Jika URL langsung berfungsi tapi URL folder tidak, cadangkan dan tangani hanya file placeholder default yang bertabrakan di folder itu. Bila server tidak memakai index.html sebagai default, atur DirectoryIndex index.html di folder ini jika provider mengizinkan. Coba tab privat untuk membedakan versi cache.
4. Navigasi internal memakai fragmen pada satu halaman. Tidak perlu aturan rewrite atau fallback SPA. Aset produksi dimuat dari /kelompok5/assets/.

Google Fonts opsional untuk tampilan; browser punya font fallback. Tautan ke layanan luar hanya navigasi, bukan backend. Penggunaan produksi lintas perangkat memerlukan backend, penyimpanan bersama untuk pesanan/check-in, dan integrasi pembayaran resmi.
