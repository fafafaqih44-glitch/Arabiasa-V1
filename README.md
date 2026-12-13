# ARABIASA

**Belajar Bahasa Arab, Jelajahi Dunia, Kuasai Perjalanan.**

ARABIASA adalah MVP platform pembelajaran Bahasa Arab untuk SMA/MA kelas 10, 11, dan 12 yang menggabungkan ruang belajar, perpustakaan kosakata, dua dunia perjalanan (Indonesia World dan Arabian World), serta simulasi bus driving 2D/2.5D menggunakan Phaser.

## Fitur yang tersedia pada MVP ini

- Dashboard siswa dengan XP, kosakata yang ditandai dikuasai, Base, dan ringkasan Mistake Review.
- Pemilihan kelas 10, 11, dan 12.
- Pemilihan Indonesia World / Arabian World yang disimpan secara lokal.
- Perpustakaan kosakata dengan pencarian, filter kategori, transliterasi, dan toggle harakat.
- Ruang belajar berisi ringkasan jenjang, bacaan, dan kuis interaktif.
- Simulator bus top-down/pseudo-perspective berbasis Phaser, dengan keyboard dan tombol sentuh.
- Checkpoint instruksi Arab dan feedback keputusan berkendara.
- Catatan kesalahan, XP, Base, dan progres disimpan menggunakan Zustand + LocalStorage.
- Lima gambar referensi visual di `public/visual-references/`.

> Catatan ruang lingkup: ini adalah MVP fungsional yang dapat dikembangkan. Simulator saat ini merupakan prototipe 2D/2.5D untuk latihan aturan dasar, bukan replika fisika bus komersial atau pelatihan mengemudi nyata. Materi perlu ditinjau guru Bahasa Arab sebelum dijadikan bahan ajar resmi. Penyimpanan LocalStorage hanya berlaku pada browser/perangkat yang sama; belum ada login, database cloud, atau dashboard guru.

## Teknologi

- Next.js App Router + React + TypeScript
- Tailwind CSS
- Phaser 3
- Zustand persist (LocalStorage)
- Lucide React
- Vitest

## Menjalankan secara lokal

Persyaratan: Node.js 20.9+ (disarankan Node 22) dan npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka http://localhost:3000.

## Pemeriksaan sebelum deployment

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

## Deploy melalui GitHub dan Vercel

1. Buat repository baru di GitHub, misalnya `arabiasa`.
2. Ekstrak source ZIP, lalu buka terminal pada folder proyek.
3. Jalankan:

```bash
git init
git add .
git commit -m "Initial Arabiasa MVP"
git branch -M main
git remote add origin https://github.com/USERNAME/arabiasa.git
git push -u origin main
```

4. Masuk ke https://vercel.com dan pilih **Add New → Project**.
5. Hubungkan akun GitHub, pilih repository `arabiasa`, dan import project.
6. Framework preset: Next.js. Build command: `npm run build`. Install command: `npm install`.
7. Tidak ada environment variable wajib untuk MVP local-first ini.
8. Klik Deploy. Setiap push baru ke branch `main` akan memicu deployment baru jika integrasi GitHub Vercel aktif.

Alternatif Vercel CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

## Struktur folder

```text
src/
  app/                 # halaman Next.js
  components/          # AppShell dan PhaserGame
  data/                # kosakata, soal, bacaan, skenario
  game/                # Phaser scene
  store/               # state dan persistensi
  types/               # tipe TypeScript
public/visual-references/
.github/workflows/ci.yml
```

## Catatan pengembangan lanjutan

1. Tambahkan konten kosakata, bacaan, dan soal setelah peninjauan guru Bahasa Arab.
2. Kembangkan rute dan lingkungan peta menjadi aset game yang lebih kaya.
3. Tambahkan model bus dan sistem fisika yang lebih realistis bila diperlukan.
4. Tambahkan autentikasi dan Supabase untuk sinkronisasi lintas perangkat serta dashboard guru.
5. Tambahkan audio orisinal/berlisensi. Tombol audio UI pada MVP saat ini hanya menyimpan preferensi; file soundtrack final belum disertakan.

## Lisensi aset

Foto bus dan gambar referensi disertakan hanya sebagai referensi desain sesuai paket proyek. Pastikan hak penggunaan aset final diperiksa sebelum aplikasi dipublikasikan secara komersial.
