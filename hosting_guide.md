# Panduan Hosting Web Admin PillMed (Next.js) ke Vercel

Cara termudah dan terbaik untuk men-deploy aplikasi Next.js adalah menggunakan **Vercel** (pembuat Next.js).

## Prasyarat
1.  Akun **GitHub** (untuk menyimpan kode).
2.  Akun **Vercel** (daftar di [vercel.com](https://vercel.com) menggunakan akun GitHub).

## Langkah 1: Upload Kode ke GitHub
Anda perlu meng-upload folder `admin_web` ke repository GitHub.

1.  Buat repository baru di GitHub (misal: `pillmed-admin`).
2.  Buka terminal di folder `d:\PillMed_Flutter\admin_web`.
3.  Jalankan perintah berikut:
    ```bash
    git init
    git add .
    git commit -m "Initial commit for admin web"
    git branch -M main
    git remote add origin https://github.com/USERNAME_ANDA/pillmed-admin.git
    git push -u origin main
    ```
    *(Ganti `USERNAME_ANDA` dengan username GitHub Anda)*

## Langkah 2: Deploy di Vercel

1.  Buka [Vercel Dashboard](https://vercel.com/dashboard).
2.  Klik tombol **"Add New..."** lalu pilih **"Project"**.
3.  Di bagian "Import Git Repository", cari repository `pillmed-admin` yang baru Anda buat, lalu klik **"Import"**.

## Langkah 3: Konfigurasi Environment Variables

Ini langkah **PENTING**. Aplikasi tidak akan berjalan jika Anda melewatkan ini.

Di halaman konfigurasi "Configure Project":
1.  Scroll ke bawah ke bagian **"Environment Variables"**.
2.  Masukkan variabel berikut satu per satu (salin nilai dari file `.env.local` Anda):

    | Key | Value (Contoh/Penjelasan) |
    | --- | --- |
    | `NEXT_PUBLIC_SUPABASE_URL` | `https://hyudbrkudyfatorcwtwl.supabase.co` |
    | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | *(Salin key panjang dari .env.local)* |
    | `SUPABASE_SERVICE_ROLE_KEY` | *(Salin key service role panjang dari .env.local)* |
    | `ADMIN_PASSWORD` | `admin123` (atau password yang Anda inginkan) |

    *Catatan: Jangan lupa klik tombol "Add" setelah memasukkan setiap pasang Key dan Value.*

## Langkah 4: Deploy

1.  Setelah semua Environment Variables dimasukkan, klik tombol **"Deploy"**.
2.  Tunggu proses build selesai (biasanya 1-2 menit).
3.  Jika sukses, Anda akan melihat tampilan "Congratulations!".
4.  Klik gambar website atau tombol "Continue to Dashboard" -> "Visit" untuk membuka web admin Anda.

## Selesai!
Web admin Anda sekarang sudah online dan bisa diakses dari mana saja menggunakan URL yang diberikan Vercel (contoh: `https://pillmed-admin.vercel.app`).
