

## Cara Menjalankan

1. **Install Library**
   Buka terminal di folder proyek, lalu ketik:
   ```bash
   npm install
   ```

2. **Setting Database**
Pastikan MySQL sudah jalan. Konfigurasi ada di file `config/database.js` (Port 3307, DB: `library_geo_db`).

3. **Jalankan Server**
  ```bash
  node app.js

  ```


Tabel database akan dibuat otomatis saat server dijalankan pertama kali.

##  Daftar API Endpoint

### 1. Public (Bisa diakses siapa saja)

* **GET** `/api/books` : Melihat semua buku.
* **GET** `/api/books/:id` : Melihat detail buku.

### 2. Admin (Wajib Header: `x-user-role: admin`)

* **POST** `/api/books` : Tambah buku baru.
* *Body (JSON)*:
```json
{
  "title": "Pengembangan Aplikasi Web",
  "author": "Brody",
  "stock": 10
}

```




* **PUT** `/api/books/:id` : Edit data buku.
* **DELETE** `/api/books/:id` : Hapus buku.

### 3. User (Wajib Header: `x-user-role: user`)

* **POST** `/api/borrow` : Pinjam buku & catat lokasi.
* *Header Tambahan*: `x-user-id: 1`
* *Body (JSON)*:
```json
{
  "bookId": 1,
  "latitude": -6.2088,
  "longitude": 106.8456
}

```





##  Screenshot

### 1. Database Terbentuk

<img width="1919" height="1079" alt="Screenshot 2026-01-28 223458" src="https://github.com/user-attachments/assets/e7459261-3321-47c7-a866-941cfaa4a459" />
<img width="1919" height="1079" alt="Screenshot 2026-01-28 223430" src="https://github.com/user-attachments/assets/9221a9b6-9ae1-4ebd-bd77-0ad2f6269321" />


### 2. Test Postman

<img width="1917" height="1072" alt="Screenshot 2026-01-28 220019" src="https://github.com/user-attachments/assets/d6f0be32-0070-413b-93a4-720912306e71" />

<img width="1919" height="1079" alt="Screenshot 2026-01-28 220151" src="https://github.com/user-attachments/assets/7828527f-0187-4c03-b535-64ca541ccee3" />

