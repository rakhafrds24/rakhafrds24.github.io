(function(){
const cfg=window.PORTFOLIO_CONFIG||{};
const live=Boolean(cfg.supabaseUrl&&cfg.supabaseKey);
const root=String(cfg.supabaseUrl||'').replace(/\/$/,'');
const storageKey='raka-portfolio-preview-v1';
let session=null;
try{session=JSON.parse(sessionStorage.getItem('raka-portfolio-session')||'null');}catch{}
const clone=x=>JSON.parse(JSON.stringify(x));
const translation={
  "Information Systems Student, Business Enthusiast & Web Developer.": "Mahasiswa Sistem Informasi, Pengembang Web & Pegiat Bisnis.",
  "A curious guy who loves building things, exploring ideas, and turning them into real projects — from web development to business and digital products.": "Saya suka mengeksplorasi ide baru dan mewujudkannya menjadi proyek nyata, mulai dari pengembangan web, bisnis, hingga produk digital.",
  "I'm Rakha Firdaus, an Information Systems student at Universitas Bina Sarana Informatika. I'm passionate about technology, business, and creating digital solutions.": "Saya Rakha Firdaus, mahasiswa Sistem Informasi di Universitas Bina Sarana Informatika. Saya tertarik dengan teknologi, bisnis, dan pengembangan solusi digital.",
  "Besides studying, I manage businesses, develop web applications, and gain hands-on experience in Business Development at PT Anugrah Argon Medica. Always learning, always building.": "Di sela perkuliahan, saya mengelola beberapa bisnis, mengembangkan aplikasi web, dan menambah pengalaman di bidang Business Development melalui magang di PT Anugrah Argon Medica. Selalu belajar, selalu berkarya.",
  "Web Development, Business, Gaming, Automotive": "Pengembangan Web, Bisnis, Gaming, Otomotif",
  "Business Development Intern": "Magang Business Development",
  "Aug 2026 – Jan 2027": "Agu 2026 – Jan 2027",
  "Internship": "Magang",
  "Product data processing, PLM workflows, item mapping, and cross-functional coordination.": "Pengolahan data produk, alur PLM, pemetaan item, serta koordinasi lintas divisi.",
  "Information Systems": "Sistem Informasi",
  "Ongoing": "Sedang berlangsung",
  "Undergraduate": "Sarjana",
  "Exploring information systems, web development, databases, and business processes.": "Mempelajari sistem informasi, pengembangan web, basis data, dan proses bisnis.",
  "Hydraulic motorcycle wash · Cengkareng, Jakarta": "Cuci motor hidrolik · Cengkareng, Jakarta",
  "Digital gaming products": "Produk gaming digital",
  "Permanent private email service": "Layanan email privat permanen",
  "Digital invitations & creative products · in development": "Undangan digital & produk kreatif · dalam pengembangan",
  "Web App": "Aplikasi Web",
  "A point-of-sale and operations management system for a motorcycle wash.": "Sistem kasir dan manajemen operasional untuk usaha cuci motor.",
  "A Laravel application designed to simplify daily transactions, manage washers and members, track revenue, and produce operational reports.": "Aplikasi Laravel untuk mempermudah transaksi harian, pengelolaan karyawan dan member, pencatatan pendapatan, serta pembuatan laporan operasional.",
  "Academic project": "Proyek akademik",
  "An open-trip and tour package website with an admin dashboard.": "Website open trip dan paket wisata dengan dashboard admin.",
  "A travel website concept for exploring destinations, browsing tour packages, and connecting customers with the administrator through WhatsApp.": "Konsep website perjalanan untuk menjelajahi destinasi, memilih paket wisata, serta menghubungkan pelanggan dengan admin melalui WhatsApp.",
  "Project concept": "Konsep proyek",
  "Company Profile": "Profil Perusahaan",
  "A company profile concept for an automotive parts distributor.": "Konsep company profile untuk distributor suku cadang otomotif.",
  "A company profile website featuring a product-facing presentation, a career section, and an admin dashboard concept for managing company content.": "Website profil perusahaan yang menampilkan informasi bisnis, halaman karier, dan konsep dashboard admin untuk mengelola konten perusahaan.",
  "Digital Product": "Produk Digital",
  "A customizable digital invitation platform for personal events.": "Platform undangan digital yang dapat dipersonalisasi untuk acara pribadi.",
  "An invitation platform in development, intended to let customers personalize guest names and generate shareable invitation links.": "Platform undangan dalam pengembangan, yang dirancang agar pelanggan dapat menyesuaikan nama tamu dan membuat tautan undangan yang bisa dibagikan.",
  "In development": "Dalam pengembangan",
  "Completed": "Selesai",
  "Personal project": "Proyek pribadi",
  "Client project": "Proyek klien",
  "UI/UX Design": "Desain UI/UX",
  "Other": "Lainnya"
};
const fallbackPlaylist=[{"title":"Hujan di Jakarta","artist":"Instrumental orisinal · Lofi","source":"assets/music/hujan-jakarta.mp3"},{"title":"Jeda Sore","artist":"Instrumental orisinal · Chill","source":"assets/music/jeda-sore.mp3"},{"title":"Tengah Malam","artist":"Instrumental orisinal · Mellow","source":"assets/music/tengah-malam.mp3"}];
function migrateData(input){const d=clone(input);const tr=v=>typeof v==='string'&&Object.prototype.hasOwnProperty.call(translation,v)?translation[v]:v;const p=d.profile||{};for(const k of ['role','bio','about','extra','interests'])p[k]=tr(p[k]);for(const j of p.journey||[])for(const k of ['title','date','label','detail'])j[k]=tr(j[k]);for(const b of p.businesses||[])b.detail=tr(b.detail);if(!Array.isArray(p.playlist))p.playlist=clone(fallbackPlaylist);d.profile=p;for(const x of d.projects||[])for(const k of ['category','description','details','stage'])x[k]=tr(x[k]);return d;}
function localData(){try{return migrateData(JSON.parse(localStorage.getItem(storageKey))||DEFAULT_PORTFOLIO)}catch{return migrateData(DEFAULT_PORTFOLIO)}}
function saveLocal(data){try{localStorage.setItem(storageKey,JSON.stringify(data))}catch{throw Error('Penyimpanan browser penuh atau tidak tersedia. Perkecil gambar atau gunakan URL aset.')}}
async function request(path,{method='GET',body,admin=false,headers={}}={}){
 const h={apikey:cfg.supabaseKey,'Content-Type':'application/json',...headers};
 if(admin){if(!session?.access_token||Date.now()>session.expires_at*1000)throw Error('Sesi berakhir. Silakan masuk kembali.');h.Authorization='Bearer '+session.access_token}
 else if(String(cfg.supabaseKey).startsWith('ey'))h.Authorization='Bearer '+cfg.supabaseKey;
 const res=await fetch(root+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body)});
 const raw=await res.text();let data;try{data=JSON.parse(raw)}catch{data=raw}
 if(!res.ok)throw Error(data?.message||data?.msg||data?.error_description||'Permintaan gagal ('+res.status+')');return data;
}
async function getData(admin=false){
 if(!live){const d=localData();return admin?d:{profile:d.profile,projects:d.projects.filter(p=>p.status==='published')}}
 const [profiles,projects]=await Promise.all([request('/rest/v1/portfolio_profile?id=eq.1&select=content',{admin}),request('/rest/v1/portfolio_projects?select=*&order=sort_order.asc'+(admin?'':'&published=eq.true'),{admin})]);
 return migrateData({profile:profiles[0]?.content||clone(DEFAULT_PORTFOLIO.profile),projects:projects.map(r=>({...r.content,id:r.id,status:r.published?'published':'draft',order:r.sort_order}))});
}
async function login(email,password){
 const s=await request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});session=s;
 if(!session.expires_at)session.expires_at=Math.floor(Date.now()/1000)+(s.expires_in||3600);
 try{const rows=await request('/rest/v1/portfolio_admins?select=user_id&user_id=eq.'+encodeURIComponent(s.user.id),{admin:true});if(!rows.length)throw Error('Akun ini bukan administrator portofolio.');sessionStorage.setItem('raka-portfolio-session',JSON.stringify(session));return s.user}catch(e){logout();throw e}
}
function logout(){session=null;sessionStorage.removeItem('raka-portfolio-session')}
function isSignedIn(){return !!session?.access_token && Date.now()<session.expires_at*1000}
async function saveProfile(profile){
 if(!live){const d=localData();d.profile=profile;saveLocal(d);return}
 await request('/rest/v1/portfolio_profile?on_conflict=id',{method:'POST',body:{id:1,content:profile},admin:true,headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});
}
async function saveProject(project){
 if(!live){const d=localData();const index=d.projects.findIndex(p=>p.id===project.id);if(index<0)d.projects.push(project);else d.projects[index]=project;saveLocal(d);return}
 const {id,status,order,...content}=project;
 await request('/rest/v1/portfolio_projects?on_conflict=id',{method:'POST',body:{id,published:status==='published',sort_order:Number(order)||0,content},admin:true,headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});
}
async function deleteProject(id){if(!live){const d=localData();d.projects=d.projects.filter(p=>p.id!==id);saveLocal(d);return}await request('/rest/v1/portfolio_projects?id=eq.'+encodeURIComponent(id),{method:'DELETE',admin:true})}
function safeUrl(value,image=false){
 if(!value)return '';
 const raw=String(value).trim();
 if(image&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(raw))return raw;
 if(/^assets\/[\w.\/-]+$/.test(raw))return raw;
 try{const url=new URL(raw);return (url.protocol==='https:'||url.protocol==='http:')?url.href:''}catch{return ''}
}
function escape(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
window.PortfolioAPI={normalizeData:migrateData,live,getData,login,logout,isSignedIn,saveProfile,saveProject,deleteProject,safeUrl,escape,resetLocal:()=>localStorage.removeItem(storageKey)};
})();
