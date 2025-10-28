# Tugasmu19 Platform

Platform jasa joki tugas dengan tampilan modern, elegan, dan full dark mode. Dibangun menggunakan React.js, Node.js, dan MySQL.

## 🛠️ Teknologi yang Digunakan

### Frontend:
- React.js (Vite)
- Tailwind CSS
- Axios
- React Router DOM
- Zustand
- Day.js

### Backend:
- Node.js + Express.js
- MySQL (mysql2)
- Nodemailer
- WhatsApp API
- Google Calendar API
- Day.js
- Dotenv
- Cors + Helmet

## 🚀 Cara Menjalankan Proyek

### Prerequisites
1. Node.js (versi 16 atau lebih baru)
2. MySQL Server
3. Git

### Setup Development

1. Clone repository
```bash
git clone [url-repository]
cd tugasmu19
```

2. Setup Backend
```bash
cd server
npm install
```

3. Setup Frontend
```bash
cd client
npm install
```

4. Konfigurasi Database
- Buat database baru di MySQL:
```sql
CREATE DATABASE tugasmu19_db;
```

5. Konfigurasi Environment Variables
- Copy file `.env.example` ke `.env`
- Isi kredensial yang diperlukan:
  - Database
  - Email
  - WhatsApp API
  - Google Calendar API
  - Admin credentials

### Menjalankan Aplikasi

1. Backend Server
```bash
cd server
npm run dev
```

2. Frontend Development Server
```bash
cd client
npm run dev
```

Aplikasi akan berjalan di:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📝 Fitur Utama

1. Beranda
   - Tagline dan informasi utama
   - Jam & tanggal realtime
   - Submenu: Layanan, Pricelist, Pembayaran

2. Pemesanan
   - Pertemuan (konsultasi)
   - Tugas
   - Projek

3. Dashboard Admin
   - Manajemen konten
   - Monitoring pesanan
   - Integrasi notifikasi

## 🌐 API Endpoints

### Auth
- POST /api/auth/login - Login admin
- POST /api/auth/verify - Verifikasi token

### Layanan
- GET /api/layanan - Daftar layanan
- POST /api/layanan - Tambah layanan (Admin)
- PUT /api/layanan/:id - Update layanan
- DELETE /api/layanan/:id - Hapus layanan

### Pemesanan
- POST /api/pertemuan - Buat janji pertemuan
- POST /api/tugas - Pesan tugas
- POST /api/proyek - Pesan proyek
- GET /api/pesanan - Lihat semua pesanan (Admin)

## 🔒 Keamanan

- Implementasi JWT untuk autentikasi
- Rate limiting untuk mencegah abuse
- Validasi input di frontend & backend
- Sanitasi data untuk mencegah SQL injection
- CORS policy yang aman
- Helmet untuk security headers

## 📦 Deployment

### Frontend
1. Build aplikasi
```bash
cd client
npm run build
```
2. Deploy ke Vercel/Netlify

### Backend
1. Setup production environment
2. Deploy ke VPS/Render/Railway

### Database
- Gunakan layanan MySQL cloud (PlanetScale/Aiven)
- Setup backup otomatis

## 🤝 Kontribusi

1. Fork repository
2. Buat branch baru
3. Commit perubahan
4. Push ke branch
5. Buat Pull Request

## 📫 Kontak

Email: tugasmu425@gmail.com
WhatsApp: 083151195556

## 📄 Lisensi

Copyright © 2025 Tugasmu19. All rights reserved.