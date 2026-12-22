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

insert into public.portfolio_profile(id,content) values(1,'{"name":"Rakha Firdaus","role":"Information Systems Student, Business Enthusiast & Web Developer.","bio":"A curious guy who loves building things, exploring ideas, and turning them into real projects — from web development to business and digital products.","about":"I''m Rakha Firdaus, an Information Systems student at Universitas Bina Sarana Informatika. I''m passionate about technology, business, and creating digital solutions.","extra":"Besides studying, I manage businesses, develop web applications, and gain hands-on experience in Business Development at PT Anugrah Argon Medica. Always learning, always building.","photo":"assets/raka.webp","interests":"Web Development, Business, Gaming, Automotive","email":"","instagram":"","linkedin":"","github":"","cv":"","journey":[{"title":"Business Development Intern","organization":"PT Anugrah Argon Medica (AAM)","date":"Aug 2026 – Jan 2027","label":"Internship","detail":"Product data processing, PLM workflows, item mapping, and cross-functional coordination."},{"title":"Information Systems","organization":"Universitas Bina Sarana Informatika","date":"Ongoing","label":"Undergraduate","detail":"Exploring information systems, web development, databases, and business processes."}],"businesses":[{"name":"Rainy Wash Steam","detail":"Hydraulic motorcycle wash · Cengkareng, Jakarta","symbol":"RW","link":"https://www.instagram.com/rainywashsteam/"},{"name":"RainyFeel Games","detail":"Digital gaming products","symbol":"RF","link":"https://www.instagram.com/rainyfeelgames/"},{"name":"RainyMail","detail":"Permanent private email service","symbol":"RM","link":""},{"name":"RJ Letters","detail":"Digital invitations & creative products · in development","symbol":"RJ","link":""}],"skills":["Laravel","PHP","MySQL","Tailwind","HTML","CSS","JavaScript","Excel","Word","GitHub"]}'::jsonb);
insert into public.portfolio_projects(id,published,sort_order,content) values('rainy-wash-pos',true,1,'{"title":"Rainy Wash POS","category":"Web App","description":"A point-of-sale and operations management system for a motorcycle wash.","details":"A Laravel application designed to simplify daily transactions, manage washers and members, track revenue, and produce operational reports.","stack":"Laravel, MySQL, Tailwind","stage":"Academic project","year":"2026","image":"","theme":"pos","demo":"","github":""}'::jsonb);
insert into public.portfolio_projects(id,published,sort_order,content) values('josjis-travel',true,2,'{"title":"JosJis Travel","category":"Web App","description":"An open-trip and tour package website with an admin dashboard.","details":"A travel website concept for exploring destinations, browsing tour packages, and connecting customers with the administrator through WhatsApp.","stack":"Laravel, MySQL, Tailwind","stage":"Project concept","year":"","image":"","theme":"travel","demo":"","github":""}'::jsonb);
insert into public.portfolio_projects(id,published,sort_order,content) values('fmr-group',true,3,'{"title":"FMR Group","category":"Company Profile","description":"A company profile concept for an automotive parts distributor.","details":"A company profile website featuring a product-facing presentation, a career section, and an admin dashboard concept for managing company content.","stack":"Laravel, MySQL, Tailwind","stage":"Project concept","year":"","image":"","theme":"fmr","demo":"","github":""}'::jsonb);
insert into public.portfolio_projects(id,published,sort_order,content) values('rj-letters',true,4,'{"title":"RJ Letters","category":"Digital Product","description":"A customizable digital invitation platform for personal events.","details":"An invitation platform in development, intended to let customers personalize guest names and generate shareable invitation links.","stack":"HTML, CSS, JavaScript","stage":"In development","year":"2026","image":"","theme":"letters","demo":"","github":""}'::jsonb);
commit;

-- After creating your administrator under Authentication > Users, copy its UUID
-- and run the following separately, replacing the placeholder:
-- insert into public.portfolio_admins(user_id) values('YOUR-USER-UUID-HERE');
