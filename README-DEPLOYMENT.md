# Panduan singkat GitHub + Vercel

## GitHub

Buat repository kosong di GitHub bernama `arabiasa`, lalu dari folder hasil ekstraksi jalankan:

```bash
git init
git add .
git commit -m "Initial Arabiasa MVP"
git branch -M main
git remote add origin https://github.com/USERNAME/arabiasa.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub Anda.

## Vercel

- Buka https://vercel.com/new
- Import repository GitHub `arabiasa`
- Framework: Next.js
- Build: `npm run build`
- Install: `npm install`
- Deploy

MVP ini tidak membutuhkan API key. Progress menggunakan LocalStorage.
