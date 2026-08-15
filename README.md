# Todo API (Express + Sequelize + PostgreSQL)

Struktur MVC simple, auth pake session (bukan JWT), buat login & CRUD todo.
Model (`models/`) dan controller (`controllers/`) dikembangkan untuk memenuhi
kontrak API di bawah, ditambah halaman web sederhana (EJS + Bootstrap) di
`views/` biar bisa dicoba langsung dari browser.

## Struktur folder
```
todo-api/
├── app.js                  # entry point
├── config/
│   └── database.js         # koneksi sequelize
├── models/
│   ├── user.model.js       # schema User
│   ├── todo.model.js       # schema Todo
│   └── index.js            # relasi User <-> Todo (1:N)
├── controllers/
│   ├── auth.controller.js  # register, login, logout
│   └── todo.controller.js  # CRUD todo
├── middlewares/
│   └── auth.middleware.js  # cek session login
├── routes/
│   ├── auth.routes.js
│   └── todo.routes.js
├── seeders/
│   └── seed.js              # data dummy user & todo
├── utils/
│   └── response.js         # format response konsisten
└── views/                   # tampilan web (EJS + Bootstrap)
    ├── auth/login.ejs       # halaman login & register
    └── todos/index.ejs      # halaman list & CRUD todo
```

## Cara install & jalanin

1. Bikin database postgres dulu:
```sql
CREATE DATABASE todo_db;
```

2. Copy `.env.example` jadi `.env`, terus sesuaikan kredensial DB kamu.

3. Install dependency:
```bash
npm install
```

4. Jalankan server:
```bash
npm run dev
```
Tabel `users` dan `todos` bakal otomatis kebuat pas server pertama kali nyala (lewat `sequelize.sync()`).

## Seeder (data dummy)

Buat isi database dengan data awal (2 user + beberapa todo), tinggal jalanin:
```bash
npm run seed
```
Ini bakal bikin (atau skip kalo udah ada, aman dijalanin berkali-kali):
- User `rizki` & `budi`, password sama-sama `password123`
- Beberapa todo dummy punya masing-masing user

Setelah itu langsung bisa login pake salah satu user di atas buat testing endpoint todo.

## Halaman web

Selain API JSON, disediakan juga tampilan web sederhana (EJS + Bootstrap) buat
nyoba fitur CRUD langsung dari browser tanpa Postman:

- `GET /login` — form login & register
- `GET /todos` — daftar todo user yang login, bisa tambah/centang/edit/hapus (wajib login, kalo belum bakal diarahkan ke `/login`)

Halaman-halaman ini konsumsi endpoint JSON yang sama seperti di bawah lewat `fetch()`.

## Endpoint

### Auth
| Method | Endpoint            | Body                          | Keterangan          |
|--------|-----------------------|--------------------------------|----------------------|
| POST   | /api/auth/register   | `{ username, password }`      | Daftar user baru     |
| POST   | /api/auth/login      | `{ username, password }`      | Login, bikin session |
| POST   | /api/auth/logout     | -                              | Logout               |

### Todo (wajib login / punya session valid)
| Method | Endpoint         | Body                          | Keterangan            |
|--------|-------------------|--------------------------------|-------------------------|
| GET    | /api/todos        | -                               | List semua todo user   |
| POST   | /api/todos        | `{ title }`                    | Tambah todo baru       |
| PUT    | /api/todos/:id    | `{ title?, is_done? }`         | Update todo            |
| DELETE | /api/todos/:id    | -                               | Hapus todo             |

## Format response
Semua response pake format seragam:
```json
{
  "code": 200,
  "success": true,
  "message": "...",
  "data": { }
}
```

## Catatan
- Auth pake `express-session`, session id disimpan di cookie `connect.sid`. Kalo test pake Postman/Insomnia, pastiin cookie di-enable biar session kebawa antar-request.
- Password di-hash pake `bcrypt` sebelum disimpan ke database, gak pernah nyimpen plain text.
- Todo dibatasi per user (`user_id`), jadi satu user gak bisa liat/edit/hapus todo punya user lain (dicek di query controller pake `where: { id, user_id }`).
- Kalo mau deploy production, ganti session store default (in-memory) ke store yang persist, misal `connect-pg-simple` biar session gak ilang tiap restart server.
