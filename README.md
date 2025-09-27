# 🚀 Express + Mongoose + JWT Authentication

Sistem autentikasi sederhana menggunakan **Express.js**, **Mongoose**, dan **JWT (JSON Web Token)**.  
Project ini sudah mendukung **Access Token** dan **Refresh Token**.

---

## 📦 Tech Stack
- [Express.js](https://expressjs.com/) – Web framework
- [Mongoose](https://mongoosejs.com/) – ODM untuk MongoDB
- [JWT](https://jwt.io/) – Autentikasi berbasis token
- [dotenv](https://github.com/motdotla/dotenv) – Load environment variables

---

## ⚙️ Instalasi & Setup

1. **Clone Repository**
   ```bash
   git clone https://github.com/username/express-mongoose-jwt-auth.git
   cd express-mongoose-jwt-auth
   ```
2. Install Dependencies
    ```bash
    npm install
    ```
3. Buat file .env 
    Salin dari .env.example
    ```bash
    cp .env.example .env
    ```
    Lalu isi sesuai konfigurasi kamu (contoh default):
    ```bash
    PORT=3000
    DB_URL=mongodb://localhost:27017/
    DB_NAME=auth
    JWT_SECRET=your_jwt_secret_key
    JWT_REFRESH_SECRET=your_jwt_refresh_secret_key
    ```
4. Jalankan Server
    ```bash
    npm run dev   # kalau pakai nodemon
    # atau
    npm start
    ```


## 📂 Struktur Direktori
```bash
.
├── src/
│   ├── models/        # Mongoose models
│   ├── routes/        # Express routes
│   ├── controllers/   # Route controllers
│   ├── middleware/    # Middleware (auth, error handler)
│   ├── utils/         # Helper functions
│   └── server.js      # Entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```


## 🔑 API Endpoint (contoh)
```bash

| Method | Endpoint             | Deskripsi                      |
| ------ | -------------------- | ------------------------------ |
| POST   | `/api/auth/register` | Register user baru             |
| POST   | `/api/auth/login`    | Login & dapatkan token         |
| GET    | `/api/auth/profile`  | Dapatkan data user (butuh JWT) |
| POST   | `/api/auth/refresh`  | Refresh access token           |

```

## 🛠️ Scripts
- npm start → Jalankan server (production)
- npm run dev → Jalankan server dengan nodemon (development)

# 📝 License
Bebas dipakai dan dikembangkan 🚀


