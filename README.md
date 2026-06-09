# Affiliate Radar

Affiliate Radar adalah dashboard riset produk affiliate. Aplikasi ini membantu user menemukan produk potensial, membaca alasan produk menarik, menyalin hook/caption, dan memakai prompt gambar/video untuk bahan promosi.

## Fitur Utama

- Registrasi dan login user.
- Dashboard produk dengan filter dan label keputusan sederhana.
- Detail produk berisi target pembeli, hook, caption, prompt gambar, dan prompt video.
- Halaman tutorial untuk alur penggunaan prompt gambar ke AI image generator lalu hasilnya ke AI video generator.
- API internal untuk import produk dari Hermes AI Agent.

## Stack

- Frontend: Vue 3, Vite, Tailwind CSS, Pinia, Vue Router.
- Backend: Node.js, Express, MongoDB, Mongoose, JWT.

## Struktur

```text
affiliate-radar/
├── client/
├── server/
└── docs/
```

## Menjalankan Lokal

### 1. Install dependencies

```bash
cd client
npm install

cd ../server
npm install
```

### 2. Siapkan environment

Copy file contoh:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Isi server `.env` minimal:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/affiliate-radar
JWT_SECRET=change_this_secret
AGENT_API_KEY=change_this_agent_key
JWT_EXPIRES_IN=7d
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change_this_admin_password
```

Isi client `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Jalankan backend

```bash
cd server
npm run dev
```

### 4. Jalankan frontend

```bash
cd client
npm run dev
```

Frontend berjalan di `http://localhost:5173`.
Backend berjalan di `http://localhost:3000`.

## Akun dan Akses

User baru bisa daftar langsung dari halaman masuk/daftar. Setelah daftar, user otomatis login dengan role `user`.

Untuk membuat admin awal:

```bash
cd server
npm run seed:admin
```

## Dokumentasi

Dokumentasi proyek ada di folder `docs/`:

- `PRD.md`
- `TECH_SPEC.md`
- `API_SPEC.md`
- `DATA_MODEL.md`
- `TASKS.md`
- `LOG.md`
- `CODING_RULES.md`

## Catatan Keamanan

Jangan upload file `.env` ke GitHub. Gunakan `.env.example` sebagai contoh konfigurasi.
