-- Run once in a new Supabase project SQL editor.
begin;
create table public.portfolio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create table public.portfolio_profile (
  id integer primary key check(id=1),
  content jsonb not null check(jsonb_typeof(content)='object')
);
create table public.portfolio_projects (
  id text primary key,
  published boolean not null default false,
  sort_order integer not null default 0,
  content jsonb not null check(jsonb_typeof(content)='object')
);
alter table public.portfolio_admins enable row level security;
alter table public.portfolio_profile enable row level security;
alter table public.portfolio_projects enable row level security;
revoke all on public.portfolio_admins,public.portfolio_profile,public.portfolio_projects from public,anon,authenticated;
grant select on public.portfolio_admins to authenticated;
grant select on public.portfolio_profile,public.portfolio_projects to anon,authenticated;
grant insert,update,delete on public.portfolio_profile,public.portfolio_projects to authenticated;
create policy admin_read_own on public.portfolio_admins for select to authenticated using(user_id=(select auth.uid()));
create policy read_profile on public.portfolio_profile for select to anon,authenticated using(true);
create policy admin_profile on public.portfolio_profile for all to authenticated
using(exists(select 1 from public.portfolio_admins a where a.user_id=(select auth.uid())))
with check(exists(select 1 from public.portfolio_admins a where a.user_id=(select auth.uid())));
create policy read_published on public.portfolio_projects for select to anon,authenticated using(published);
create policy admin_projects on public.portfolio_projects for all to authenticated
using(exists(select 1 from public.portfolio_admins a where a.user_id=(select auth.uid())))
with check(exists(select 1 from public.portfolio_admins a where a.user_id=(select auth.uid())));


insert into public.portfolio_profile(id,content) values(1,'{"name":"Rakha Firdaus","role":"Mahasiswa Sistem Informasi, Pengembang Web & Pegiat Bisnis.","bio":"Saya suka mengeksplorasi ide baru dan mewujudkannya menjadi proyek nyata, mulai dari pengembangan web, bisnis, hingga produk digital.","about":"Saya Rakha Firdaus, mahasiswa Sistem Informasi di Universitas Bina Sarana Informatika. Saya tertarik dengan teknologi, bisnis, dan pengembangan solusi digital.","extra":"Di sela perkuliahan, saya mengelola beberapa bisnis, mengembangkan aplikasi web, dan menambah pengalaman di bidang Business Development melalui magang di PT Anugrah Argon Medica. Selalu belajar, selalu berkarya.","photo":"assets/raka.webp","interests":"Pengembangan Web, Bisnis, Gaming, Otomotif","email":"","instagram":"","linkedin":"","github":"","cv":"","journey":[{"title":"Magang Business Development","organization":"PT Anugrah Argon Medica (AAM)","date":"Agu 2026 – Jan 2027","label":"Magang","detail":"Pengolahan data produk, alur PLM, pemetaan item, serta koordinasi lintas divisi."},{"title":"Sistem Informasi","organization":"Universitas Bina Sarana Informatika","date":"Sedang berlangsung","label":"Sarjana","detail":"Mempelajari sistem informasi, pengembangan web, basis data, dan proses bisnis."}],"businesses":[{"name":"Rainy Wash Steam","detail":"Cuci motor hidrolik · Cengkareng, Jakarta","symbol":"RW","logo":"","link":"https://www.instagram.com/rainywashsteam/"},{"name":"RainyFeel Games","detail":"Produk gaming digital","symbol":"RF","logo":"","link":"https://www.instagram.com/rainyfeelgames/"},{"name":"RainyMail","detail":"Layanan email privat permanen","symbol":"RM","logo":"","link":""},{"name":"RJ Letters","detail":"Undangan digital & produk kreatif · dalam pengembangan","symbol":"RJ","logo":"","link":""}],"skills":["Laravel","PHP","MySQL","Tailwind","HTML","CSS","JavaScript","Excel","Word","GitHub"],"playlist":[{"title":"Hujan di Jakarta","artist":"Instrumental orisinal · Lofi","source":"assets/music/hujan-jakarta.mp3"},{"title":"Jeda Sore","artist":"Instrumental orisinal · Chill","source":"assets/music/jeda-sore.mp3"},{"title":"Tengah Malam","artist":"Instrumental orisinal · Mellow","source":"assets/music/tengah-malam.mp3"}]}'::jsonb);
insert into public.portfolio_projects(id,published,sort_order,content) values('rainy-wash-pos',true,1,'{"title":"Rainy Wash POS","category":"Aplikasi Web","description":"Sistem kasir dan manajemen operasional untuk usaha cuci motor.","details":"Aplikasi Laravel untuk mempermudah transaksi harian, pengelolaan karyawan dan member, pencatatan pendapatan, serta pembuatan laporan operasional.","stack":"Laravel, MySQL, Tailwind","stage":"Proyek akademik","year":"2026","image":"","theme":"pos","demo":"","github":""}'::jsonb);
insert into public.portfolio_projects(id,published,sort_order,content) values('josjis-travel',true,2,'{"title":"JosJis Travel","category":"Aplikasi Web","description":"Website open trip dan paket wisata dengan dashboard admin.","details":"Konsep website perjalanan untuk menjelajahi destinasi, memilih paket wisata, serta menghubungkan pelanggan dengan admin melalui WhatsApp.","stack":"Laravel, MySQL, Tailwind","stage":"Konsep proyek","year":"","image":"","theme":"travel","demo":"","github":""}'::jsonb);
insert into public.portfolio_projects(id,published,sort_order,content) values('fmr-group',true,3,'{"title":"FMR Group","category":"Profil Perusahaan","description":"Konsep company profile untuk distributor suku cadang otomotif.","details":"Website profil perusahaan yang menampilkan informasi bisnis, halaman karier, dan konsep dashboard admin untuk mengelola konten perusahaan.","stack":"Laravel, MySQL, Tailwind","stage":"Konsep proyek","year":"","image":"","theme":"fmr","demo":"","github":""}'::jsonb);
insert into public.portfolio_projects(id,published,sort_order,content) values('rj-letters',true,4,'{"title":"RJ Letters","category":"Produk Digital","description":"Platform undangan digital yang dapat dipersonalisasi untuk acara pribadi.","details":"Platform undangan dalam pengembangan, yang dirancang agar pelanggan dapat menyesuaikan nama tamu dan membuat tautan undangan yang bisa dibagikan.","stack":"HTML, CSS, JavaScript","stage":"Dalam pengembangan","year":"2026","image":"","theme":"letters","demo":"","github":""}'::jsonb);
commit;

-- Setelah membuat admin di Authentication > Users, salin UUID-nya.
-- Jalankan perintah berikut secara terpisah setelah mengganti UUID:
-- insert into public.portfolio_admins(user_id) values('YOUR-USER-UUID-HERE');
