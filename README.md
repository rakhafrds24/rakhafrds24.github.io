# RAKA — Personal Universe

Website portfolio statis, dibuat dengan HTML, CSS, JavaScript dan foto asli Rakha. Tidak membutuhkan instalasi package atau build process. Buka index.html melalui Live Server VS Code (atau HTTP server lokal) untuk preview.

## Upload ke GitHub Pages tanpa hosting berbayar
1. Buat repository public baru bernama `USERNAME.github.io` (atau nama project lain).
2. Upload **semua file dan folder di dalam folder ZIP ini** ke root repository, termasuk folder assets.
3. GitHub > Settings > Pages > Deploy from a branch > main > /(root) > Save.
4. Tunggu deployment. Akses URL yang tampil di halaman Pages. Admin ada pada `admin.html`.

## Mode preview (default)
Dashboard dapat dibuka dari footer. Semua perubahan tersimpan di localStorage pada browser tersebut; tidak ada login dan tidak dapat mengubah data pengunjung lain. Untuk mempublikasikan tanpa Supabase:
- Setelah mengedit di dashboard, klik **Ekspor data.js publik** di Ringkasan.
- Replace data.js di repository GitHub dengan file hasil export dan commit.
- Draft tidak termasuk dalam export. Jangan masukkan konten pribadi ke profil yang dipublikasikan.

## Mode live (opsional: Supabase)
1. Buat project Supabase sendiri, lalu jalankan setup.sql pada SQL Editor satu kali. Script membuat tabel, seed, dan RLS.
2. Pada Authentication > Users, buat user admin dengan email/password yang kuat. Matikan public signup jika tidak diperlukan.
3. Salin UUID user baru. Jalankan SQL berikut setelah mengganti UUID dengan ID sebenarnya:
   `insert into public.portfolio_admins(user_id) values ('UUID-ADMIN');`
4. Pada config.js, masukkan project URL HTTPS dan **publishable key (atau anon key)**. Jangan pernah memasukkan service-role/secret key atau password!
5. Commit ke GitHub dan buka admin.html. Login memakai user admin tadi. Uji juga bahwa anonymous user hanya dapat melihat project published dan tidak dapat menulis data.
6. Setelah disambungkan, dashboard akan menggunakan database bukan localStorage. Apabila sebelumnya ada perubahan preview, masukkan ulang project tersebut lewat dashboard online.
7. Supabase membatasi pemakaian free tier dan dapat menjeda project yang tidak aktif. Login online dan RLS belum diuji terhadap project Supabase nyata karena database belum diberikan.

## Customize
- `data.js` : data bawaan / export published
- `config.js` : URL dan publishable key backend, opsional
- `style.css`, `admin.css` : tema
- `admin.html` : CRUD project, profile, experience, businesses, skills, links.
- `assets/raka.webp` : foto asli.
- `resume.html` : ringkasan printable; masukkan tautan CV PDF asli via admin jika tersedia.
- Thumbnail tanpa screenshot adalah ilustrasi; ganti dengan gambar asli melalui dashboard. Upload gambar maksimal 800 KB dan disimpan sebagai data URL dalam konten untuk versi ini.
- Periksa semua data, tahun, tautan, dan klaim sebelum dibagikan ke HRD.
- Jangan mengunggah data rahasia perusahaan atau informasi pelanggan.

## Versi 2.0
- UI portofolio, CV dan dashboard dalam bahasa Indonesia.
- About tanpa kotak 4 petak; badge minat seragam; kartu proyek berwarna terang.
- Logo bisnis dapat diunggah dari Bisnis & Keahlian (maksimal 300 KB per gambar). Jika logo belum diunggah, inisial tetap tampil.
- Kontak langsung membuka Instagram pribadi jika URL sudah diatur.
- Playlist musik memutar tiga instrumental orisinal yang disintesis untuk website ini; tidak ada lagu komersial atau streaming Spotify. Klik Putar terlebih dahulu karena browser umumnya membatasi autoplay audio. Pemutar mini muncul saat musik dimainkan dan section musik tidak terlihat.
- Mini game Tangkap si Lime berdurasi 15 detik dengan rekor lokal.
- Untuk menambah lagu sendiri, gunakan Menu Playlist Musik di dashboard. Unggah file audio milik sendiri/berizin ke assets/music/ di GitHub lalu masukkan path relatif tersebut, atau URL langsung MP3 yang dapat diakses publik. Link halaman Spotify/YouTube bukan file audio langsung.
- Mode lokal: klik Simpan perubahan -> Ringkasan -> Ekspor data.js publik -> upload file data.js ke GitHub. Gunakan tab Incognito untuk memastikan hasil publikasi bagi pengunjung baru.
- Jika sudah pernah menyesuaikan data.js di versi lama, backup file tersebut dan pertahankan file data.js lama saat mengunggah versi ini; api.js akan menerjemahkan teks bawaan yang masih sama dan menambahkan playlist default jika belum tersedia. Teks yang sudah dikustom tidak diterjemahkan otomatis.
- Jangan timpa config.js jika sudah mengatur Supabase. Script setup.sql hanya untuk database baru; jangan jalankan ulang pada project yang sudah memiliki tabel.
