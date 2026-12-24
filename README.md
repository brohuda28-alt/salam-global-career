# Persiapan Program Kerja ke Jepang — Salam Global Career

Starter kit online menggunakan Next.js + Supabase Auth + PostgreSQL + Vercel.

## Yang tersedia
- Login email/password (akun dibuat oleh admin, tanpa pendaftaran publik).
- Dashboard membaca jumlah siswa aktif, kelas, pertemuan, dan pertemuan terbaru dari Supabase.
- Database untuk profil admin/pengajar, kelas, penugasan pengajar, siswa, pertemuan, dan absensi.
- Row Level Security (RLS): admin mengelola semua data; pengajar hanya melihat/mengisi data kelas yang ditugaskan.
- Logo Salam Global Career.

## 1. Buat project Supabase
1. Buka https://database.new lalu buat project.
2. Simpan database password dengan aman.
3. Buka SQL Editor, pilih New query, tempel seluruh isi `supabase/schema.sql`, lalu Run.
4. Buka Project Settings / API (atau Connect) dan salin Project URL serta anon/publishable key.

## 2. Siapkan akun admin
1. Di Supabase buka Authentication > Users > Add user.
2. Buat user admin dengan email dan password yang kuat.
3. Salin UUID user tersebut.
4. Di SQL Editor jalankan:
   `insert into public.profiles (id, full_name, role) values ('UUID_USER', 'Administrator', 'admin');`
5. Jangan pernah menaruh service_role key di browser atau repository.

## 3. Jalankan lokal (opsional)
1. Install Node.js versi LTS.
2. Salin `.env.example` menjadi `.env.local`.
3. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Jalankan:
   `npm install`
   `npm run dev`
5. Buka http://localhost:3000

## 4. Deploy gratis ke Vercel
1. Upload folder project ini ke repository GitHub baru.
2. Buka https://vercel.com/new dan import repository tersebut.
3. Framework akan terdeteksi sebagai Next.js. Klik Deploy.
4. Di Vercel Project Settings > Environment Variables tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Redeploy project. Vercel memberi alamat gratis berbentuk `nama-project.vercel.app`.

## 5. Tambahkan pengajar dan kelas
1. Admin membuat akun pengajar di Authentication > Users.
2. Tambahkan profil:
   `insert into public.profiles (id, full_name, role) values ('UUID_PENGAJAR', 'Nama Pengajar', 'teacher');`
3. Tambahkan kelas lewat SQL atau dashboard Supabase:
   `insert into public.classes (name, schedule) values ('Kelas A', 'Senin–Jumat');`
4. Tugaskan pengajar:
   `insert into public.class_teachers (class_id, teacher_id) values ('UUID_KELAS', 'UUID_PENGAJAR');`

## Catatan penting
Ini fondasi online yang sudah disiapkan, bukan deployment live. Deployment membutuhkan akun Supabase, GitHub, dan Vercel milik pemilik aplikasi. Dashboard starter ini sudah membaca data online; form CRUD dan layar input absensi online perlu diselesaikan sebagai iterasi aplikasi berikutnya sebelum operasional penuh. Jangan masukkan data pribadi siswa nyata sampai pengujian login, RLS, backup, dan kebijakan privasi selesai.
