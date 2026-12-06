# TaskFlow - Employee & Task Management Portal (QA Automation Sandbox)

Aplikasi web simulasi pengujian QA Automation berbasis **HTML5**, **Tailwind CSS (CDN)**, dan **Vanilla JavaScript (ES6+)** dengan penyimpanan `localStorage` untuk deployment statis (GitHub Pages).

## Struktur Halaman & File

- `index.html` — Halaman Login dengan validasi, Remember Me (`localStorage` vs `sessionStorage`), toggle show/hide password, dan proteksi sesi.
- `dashboard.html` — Dashboard dengan 4 kartu statistik dinamis, tabel aktivitas terbaru, dan tombol **Reset Demo Data**.
- `employees.html` (`js/employees.js`) — Manajemen Karyawan (CRUD modal, search real-time, filter departemen, pagination 5 data/halaman, konfirmasi hapus, toast).
- `tasks.html` (`js/tasks.js`) — Manajemen Tugas dengan simulasi loading 1.5 detik (Explicit Wait), dropdown status cepat, hapus tugas, dan simulasi lampiran file.
- `sandbox.html` (`js/sandbox.js`) — Edge-case Selenium: JS Alerts (`Alert`, `Confirm`, `Prompt`), `<iframe>` mini form, delayed hidden element (2 detik), dan hover dropdown menu.
- `legacy-report.html` (`js/legacy-report.js`) — Halaman tantangan **XPath-only** (sengaja tanpa `id`, `name`, maupun `data-testid` di dalam `<main>`).

## Akun Demo Login

| Role  | Email          | Password    |
| ----- | -------------- | ----------- |
| Admin | `admin@qa.com` | `Admin123!` |
| Staff | `staff@qa.com` | `Staff123!` |

> Seluruh data awal (seed data) otomatis terisi ke `localStorage` saat pertama kali aplikasi dibuka. Gunakan tombol **Reset Demo Data** di halaman Dashboard untuk mengembalikan data ke kondisi awal.

## Panduan Tantangan XPath (`legacy-report.html`)

Area konten utama (`<main>`) pada `legacy-report.html` **tidak memiliki atribut `id`, `name`, maupun `data-testid`**. Berikut adalah daftar skenario dan contoh XPath yang dapat digunakan untuk latihan:

1. **Input Tanpa Label `for` & Class Tombol Dinamis Acak**
   - Target input **Kode Proyek**:
     ```xpath
     //span[normalize-space()='Kode Proyek']/parent::div/following-sibling::div//input
     ```
   - Target input **Anggaran**:
     ```xpath
     //span[normalize-space()='Anggaran']/parent::div/following-sibling::div//input
     ```
   - Target tombol **Simpan Laporan** (class berubah acak setiap refresh, misal `btn-x92a1`):
     ```xpath
     //button[normalize-space()='Simpan Laporan']
     ```

2. **Tabel Nested Tanpa ID & Teks Berspasi Ekstra**
   - Klik tombol **Approve** milik baris **Budi Santoso**:
     ```xpath
     //tr[.//span[normalize-space()='Budi Santoso']]//button[normalize-space()='Approve']
     ```
   - Cek status baris **Siti Rahmawati**:
     ```xpath
     //tr[.//span[normalize-space()='Siti Rahmawati']]/td[4]//span
     ```

3. **Card Grid dengan Struktur Mirip**
   - Klik tombol **Pilih Paket** pada kartu **Paket Pro**:
     ```xpath
     //h3[normalize-space()='Paket Pro']/ancestor::div[contains(@class, 'legacy-package-card')]//button[normalize-space()='Pilih Paket']
     ```

4. **Dynamic Attribute & Prefix/Suffix**
   - Target elemen status dengan atribut `data-status="pending_XXXXX"` (angka belakang acak setiap reload):
     ```xpath
     //div[starts-with(@data-status, 'pending_')]
     ```
