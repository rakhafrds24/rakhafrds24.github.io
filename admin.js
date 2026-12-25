(function(){
const A=PortfolioAPI,E=A.escape,U=A.safeUrl,$=id=>document.getElementById(id);
let data,tab='overview',editId=null,imageData='',keepPhoto='',messageTimer;
const labels={overview:'Ringkasan',projects:'Proyek',profile:'Profil & Tentang',gallery:'Galeri Foto',gaming:'Galeri Tambahan',certificates:'Sertifikat',journey:'Perjalanan',business:'Bisnis & Keahlian',music:'Playlist Musik',contact:'Kontak & CV'};
function notify(s,error=false){const el=$('notification');el.textContent=s;el.className='notification'+(error?' error':'');el.hidden=false;clearTimeout(messageTimer);messageTimer=setTimeout(()=>el.hidden=true,8500)}
const field=(name,label,value,type='text',hint='')=>'<label>'+E(label)+'<input type="'+E(type)+'" name="'+E(name)+'" value="'+E(value||'')+'" '+(type==='url'?'placeholder="https://..."':'')+'>'+(hint?'<small>'+E(hint)+'</small>':'')+'</label>';
const area=(name,label,value)=>'<label>'+E(label)+'<textarea rows="3" name="'+E(name)+'">'+E(value||'')+'</textarea></label>';
const saveBtn='<button class="btn btn-lime" type="submit">Simpan perubahan</button>';
function table(projects){
 if(!projects.length)return '<p class="empty-text">Belum ada proyek. Tambahkan proyek pertama kamu.</p>';
 return '<div class="table-scroll"><table class="admin-table"><thead><tr><th>Proyek</th><th>Kategori</th><th>Status</th><th>Urutan</th><th>Aksi</th></tr></thead><tbody>'+projects.slice().sort((a,b)=>(a.order||0)-(b.order||0)).map(p=>'<tr><td class="project-name">'+E(p.title)+'</td><td>'+E(p.category)+'</td><td><span class="status-'+(p.status==='published'?'published':'draft')+'">'+(p.status==='published'?'Dipublikasikan':'Draf')+'</span></td><td>'+E(p.order)+'</td><td><div class="row-buttons"><button class="mini-btn" data-edit="'+E(p.id)+'">Edit</button><button class="mini-btn" data-toggle="'+E(p.id)+'">'+(p.status==='published'?'Jadikan draf':'Publikasikan')+'</button><button class="mini-btn danger" data-delete="'+E(p.id)+'">Hapus</button></div></td></tr>').join('')+'</tbody></table></div>';
}
function recordJourney(j={}){return '<div class="record" data-record="journey"><div class="record-head"><strong>Pengalaman atau pendidikan</strong><button type="button" class="mini-btn danger" data-remove>Hapus</button></div><div class="field-grid">'+field('title','Jabatan / bidang',j.title)+field('organization','Instansi',j.organization)+field('date','Periode',j.date)+field('label','Jenis',j.label)+'</div>'+area('detail','Deskripsi',j.detail)+'</div>'}
function logoPreview(logo){const safe=U(logo,true);return safe?'<img src="'+E(safe)+'" alt="Pratinjau logo">':'<span>Belum ada logo (inisial ditampilkan)</span>'}
function recordBusiness(b={}){const logo=U(b.logo,true)||'';return '<div class="record" data-record="business" data-logo="'+E(logo)+'"><div class="record-head"><strong>Bisnis</strong><button type="button" class="mini-btn danger" data-remove>Hapus bisnis</button></div><div class="field-grid">'+field('name','Nama bisnis',b.name)+field('symbol','Inisial (jika tanpa logo)',b.symbol)+field('detail','Deskripsi',b.detail)+field('link','URL website atau media sosial',b.link,'url')+'</div><div class="business-logo-editor"><div class="logo-preview" data-logo-preview>'+logoPreview(logo)+'</div><div class="logo-fields"><label>Unggah logo bisnis<input type="file" name="logoFile" accept="image/png,image/jpeg,image/webp,image/gif"><small>PNG, JPG, WebP atau GIF. Maksimal 300 KB per logo.</small></label>'+field('logoUrl','Atau URL logo (opsional)',logo.startsWith('http')?logo:'','url')+'<button type="button" class="mini-btn" data-remove-logo>Hapus logo</button></div></div></div>'}
async function readLogo(file){if(file&&file.size>300*1024)throw Error('Ukuran logo maksimal 300 KB.');return readImage(file)}
function setLogoPreview(row,logo){row.querySelector('[data-logo-preview]').innerHTML=logoPreview(logo)}
async function collectBusiness(row){const result={};for(const fieldName of ['name','symbol','detail','link'])result[fieldName]=row.querySelector('[name="'+fieldName+'"]').value;
 const chosen=await readLogo(row.querySelector('[name="logoFile"]').files[0]);const url=row.querySelector('[name="logoUrl"]').value.trim();const logo=chosen||url||row.dataset.logo||'';
 if(logo&&!U(logo,true))throw Error('URL logo tidak valid. Gunakan http atau https.');if(result.link&&!U(result.link))throw Error('URL website bisnis tidak valid.');result.logo=logo;return result}

function recordTrack(t={}){return '<div class="record" data-record="track"><div class="record-head"><strong>Lagu</strong><button type="button" class="mini-btn danger" data-remove>Hapus lagu</button></div><div class="field-grid">'+field('title','Judul lagu',t.title)+field('artist','Artis / keterangan',t.artist)+'</div>'+field('source','Path atau URL audio langsung',t.source,'text','Contoh: assets/music/lagu.mp3 atau https://.../lagu.mp3')+'</div>'}
const GALLERY_LIMIT=6;
let galleryDraft=[],galleryBusy=false;
function galleryPhoto(entry,p=data.profile){return entry.useProfile?(U(p.photo,true)||'assets/raka.webp'):U(entry.image,true)}
function galleryFromProfile(p){
 if(!Array.isArray(p.gallery))return [{useProfile:true,image:'',caption:'Itu saya!'}];
 return p.gallery.filter(x=>x&&(x.useProfile||U(x.image,true))).slice(0,GALLERY_LIMIT).map(x=>({useProfile:!!x.useProfile,image:x.useProfile?'':String(x.image||''),caption:String(x.caption||'')}));
}
function syncGalleryCaptions(){
 document.querySelectorAll('#gallery-items [data-gallery-caption]').forEach(input=>{const item=galleryDraft[Number(input.dataset.galleryCaption)];if(item)item.caption=input.value.trim().slice(0,90)});
}
function renderGalleryItems(){
 const list=$('gallery-items');if(!list)return;
 list.innerHTML=galleryDraft.length?galleryDraft.map((entry,i)=>'<div class="gallery-editor-item"><img src="'+E(galleryPhoto(entry))+'" alt="Pratinjau foto '+(i+1)+'"><div class="gallery-editor-fields"><div class="record-head"><strong>Foto '+(i+1)+(entry.useProfile?' · Foto profil':'')+'</strong></div><label>Keterangan (opsional)<input type="text" data-gallery-caption="'+i+'" maxlength="90" value="'+E(entry.caption)+'" placeholder="Contoh: Liburan akhir pekan"></label><div class="gallery-editor-actions"><button type="button" class="mini-btn" data-gallery-move="'+i+'" data-direction="-1"'+(i===0?' disabled':'')+'>Naik</button><button type="button" class="mini-btn" data-gallery-move="'+i+'" data-direction="1"'+(i===galleryDraft.length-1?' disabled':'')+'>Turun</button><button type="button" class="mini-btn danger" data-gallery-remove="'+i+'">Hapus</button></div></div></div>').join(''):'<p class="empty-text">Belum ada foto galeri. Foto profil akan tetap ditampilkan.</p>';
 $('gallery-count').textContent=galleryDraft.length+' / '+GALLERY_LIMIT+' foto';
 $('gallery-files').disabled=galleryBusy||galleryDraft.length>=GALLERY_LIMIT;
 $('gallery-add-url').disabled=galleryBusy||galleryDraft.length>=GALLERY_LIMIT;
 $('gallery-add-profile').disabled=galleryBusy||galleryDraft.length>=GALLERY_LIMIT||galleryDraft.some(x=>x.useProfile);
}
function renderGalleryPanel(p){
 galleryDraft=galleryFromProfile(p);
 $('admin-content').innerHTML='<section class="admin-card"><div class="card-head"><h2>Galeri Tentang Saya</h2><strong id="gallery-count"></strong></div><p>Tambahkan maksimal 6 foto untuk galeri polaroid. Foto utama di beranda tidak berubah.</p><form id="gallery-form"><label>Unggah foto (boleh pilih beberapa sekaligus)<input id="gallery-files" type="file" accept="image/jpeg,image/png,image/webp" multiple><small>JPG, PNG, atau WebP. Foto diperkecil otomatis agar ringan.</small></label><div class="gallery-editor-add"><label>Atau URL / path foto<input id="gallery-url" type="text" placeholder="assets/foto-galeri.webp atau https://..."></label><button type="button" class="btn btn-outline" id="gallery-add-url">Tambah URL</button><button type="button" class="btn btn-outline" id="gallery-add-profile">Tambah foto profil</button></div><div id="gallery-items"></div>'+saveBtn+'</form></section>';
 renderGalleryItems();
}
function resizeGalleryImage(file){
 return new Promise((resolve,reject)=>{
  if(!file||!/^image\/(jpeg|png|webp)$/i.test(file.type))return reject(Error('Gunakan foto JPG, PNG, atau WebP.'));
  if(file.size>15*1024*1024)return reject(Error('Maksimal 15 MB per foto sebelum diperkecil.'));
  const objectUrl=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{
   try{
    if(!img.naturalWidth||!img.naturalHeight)throw Error('Foto tidak dapat dibaca.');
    const ratio=Math.min(1,1100/Math.max(img.naturalWidth,img.naturalHeight));
    let w=Math.max(1,Math.round(img.naturalWidth*ratio)),h=Math.max(1,Math.round(img.naturalHeight*ratio));
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    if(!ctx)throw Error('Pemrosesan gambar tidak tersedia.');
    let result='';
    for(let attempt=0;attempt<7;attempt++){
     canvas.width=w;canvas.height=h;ctx.fillStyle='#fffdfa';ctx.fillRect(0,0,w,h);ctx.drawImage(img,0,0,w,h);
     result=canvas.toDataURL('image/jpeg',attempt<2?.84:.74);
     if(result.length<180*1024*4/3){resolve(result);return}
     w=Math.max(1,Math.round(w*.78));h=Math.max(1,Math.round(h*.78));
    }
    throw Error('Foto tidak bisa diperkecil. Gunakan foto yang lebih ringan.');
   }catch(err){reject(err)}finally{URL.revokeObjectURL(objectUrl)}
  };
  img.onerror=()=>{URL.revokeObjectURL(objectUrl);reject(Error('Foto tidak dapat dibuka.'))};
  img.src=objectUrl;
 });
}
function addGalleryTab(){
 const nav=document.querySelector('.side-nav');if(!nav||nav.querySelector('[data-tab="gallery"]'))return;
 const b=document.createElement('button');b.type='button';b.dataset.tab='gallery';
 b.innerHTML='<span aria-hidden="true">▧</span> Galeri Foto';
 const anchor=nav.querySelector('[data-tab="profile"]');if(anchor)anchor.after(b);else nav.append(b);
 const style=document.createElement('style');style.textContent=`
 #gallery-items{display:grid;gap:12px;margin:16px 0}
 .gallery-editor-item{display:grid;grid-template-columns:112px minmax(0,1fr);gap:14px;align-items:start;border:1px solid #d7d3c9;border-radius:14px;padding:12px;background:#f5f2e9}
 .gallery-editor-item img{width:112px;aspect-ratio:4/5;object-fit:cover;border-radius:9px;display:block;background:#e4e4df}
 .gallery-editor-fields{min-width:0}
 .gallery-editor-fields .record-head{margin-bottom:8px}
 .gallery-editor-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}
 .gallery-editor-add{display:flex;align-items:flex-end;flex-wrap:wrap;gap:8px}
 .gallery-editor-add label{flex:1 1 220px;margin:0}
 .gallery-editor-add .btn{flex:0 0 auto;font-size:13px}
 @media(max-width:480px){.gallery-editor-item{grid-template-columns:85px minmax(0,1fr);gap:10px;padding:8px}.gallery-editor-item img{width:85px}}
 `;document.head.appendChild(style);
}

const certificatesFor=p=>Array.isArray(p.certificates)?p.certificates.filter(c=>c&&typeof c==='object'):[];
function certificatePreview(image){const safe=U(image,true);return safe?'<img src="'+E(safe)+'" alt="Pratinjau sertifikat">':'<span>Belum ada gambar</span>'}
function certificateRecord(c={}){
 const image=U(c.image,true)||'';
 return '<div class="record" data-record="certificate" data-certificate-image="'+E(image)+'"><div class="record-head"><strong>Sertifikat</strong><button type="button" class="mini-btn danger" data-remove>Hapus sertifikat</button></div>'+
 '<div class="field-grid">'+field('title','Nama sertifikasi',c.title)+field('issuer','Instansi / penerbit',c.issuer)+field('date','Tanggal / tahun',c.date)+field('url','Tautan sertifikat / PDF (opsional)',c.url,'text','Contoh: assets/sertifikat.pdf atau https://...')+'</div>'+
 area('description','Deskripsi (opsional)',c.description)+
 '<div class="business-logo-editor"><div class="logo-preview" style="width:100%;height:96px;min-width:110px" data-certificate-preview>'+certificatePreview(image)+'</div><div class="logo-fields"><label>Unggah foto sertifikat (opsional)<input type="file" name="certificateFile" accept="image/png,image/jpeg,image/webp,image/gif"><small>PNG, JPG atau WebP, maksimal 800 KB. Pastikan tidak memuat informasi pribadi yang tidak ingin dipublikasikan.</small></label>'+
 field('certificateUrl','Atau URL gambar / path aset',image.startsWith('data:')?'':image,'text','Contoh: assets/sertifikat.webp')+
 '<button type="button" class="mini-btn" data-remove-certificate-image>Hapus gambar</button></div></div></div>';
}
async function certificateImage(file){
 if(file&&file.size>800*1024)throw Error('Ukuran gambar sertifikat maksimal 800 KB.');
 return readImage(file);
}
async function collectCertificate(row){
 const result={};for(const k of ['title','issuer','date','description','url'])result[k]=row.querySelector('[name="'+k+'"]').value.trim();
 const chosen=await certificateImage(row.querySelector('[name="certificateFile"]').files[0]);
 const input=row.querySelector('[name="certificateUrl"]').value.trim();
 result.image=chosen||input||row.dataset.certificateImage||'';
 if(!result.title)throw Error('Isi nama sertifikat.');
 if(result.url&&!U(result.url))throw Error('Tautan sertifikat tidak valid. Gunakan path assets/ atau URL http/https.');
 if(result.image&&!U(result.image,true))throw Error('URL gambar sertifikat tidak valid.');
 return result;
}
function addCertificateTab(){
 const nav=document.querySelector('.side-nav');
 if(!nav||nav.querySelector('[data-tab="certificates"]'))return;
 const button=document.createElement('button');button.type='button';button.dataset.tab='certificates';
 button.innerHTML='<span aria-hidden="true" style="font-size:16px">✓</span> Sertifikat';
 const after=nav.querySelector('[data-tab="journey"]');
 if(after)after.after(button);else nav.append(button);
}

const GAMING_LIMIT=8;
let gamingDraft=[],gamingBusy=false;
function gamingFromProfile(p){
 const arr=Array.isArray(p?.gamingGallery)?p.gamingGallery:[];
 const seen=new Set(),result=[];
 for(const item of arr){
  const entry=typeof item==='string'?{image:item}:item;
  if(!entry)continue;const image=U(entry.image,true);
  if(!image||seen.has(image))continue;seen.add(image);result.push({image,caption:String(entry.caption||'').slice(0,100)});
  if(result.length>=GAMING_LIMIT)break;
 }
 return result;
}
function syncGamingCaptions(){
 document.querySelectorAll('#gaming-items [data-gaming-caption]').forEach(input=>{
  const item=gamingDraft[Number(input.dataset.gamingCaption)];
  if(item)item.caption=input.value.trim().slice(0,100);
 });
}
function collectGaming(){
 syncGamingCaptions();return gamingFromProfile({gamingGallery:gamingDraft});
}
function renderGamingItems(){
 const list=$('gaming-items');if(!list)return;
 const busy=gamingBusy,full=gamingDraft.length>=GAMING_LIMIT;
 list.innerHTML=gamingDraft.length?gamingDraft.map((entry,i)=>
  '<div class="gallery-editor-item"><img src="'+E(entry.image)+'" alt="Pratinjau foto tambahan '+(i+1)+'"><div class="gallery-editor-fields"><strong>Foto '+(i+1)+'</strong>'+
  '<label>Keterangan (opsional)<input type="text" data-gaming-caption="'+i+'" maxlength="100" value="'+E(entry.caption)+'" placeholder="Contoh: Momen favorit"></label>'+
  '<div class="gallery-editor-actions"><button type="button" class="mini-btn" data-gaming-move="'+i+'" data-direction="-1"'+(busy||i===0?' disabled':'')+'>Naik</button>'+
  '<button type="button" class="mini-btn" data-gaming-move="'+i+'" data-direction="1"'+(busy||i===gamingDraft.length-1?' disabled':'')+'>Turun</button>'+
  '<button type="button" class="mini-btn danger" data-gaming-remove="'+i+'"'+(busy?' disabled':'')+'>Hapus</button></div></div></div>'
 ).join(''):'<p class="empty-text">Belum ada foto tambahan.</p>';
 $('gaming-count').textContent=gamingDraft.length+' / '+GAMING_LIMIT+' foto';
 $('gaming-files').disabled=busy||full;$('gaming-add-url').disabled=busy||full;$('gaming-url').disabled=busy||full;
}
function renderGamingPanel(p){
 gamingDraft=gamingFromProfile(p);
 const title=typeof p.extraGalleryTitle==='string'&&p.extraGalleryTitle.trim()?p.extraGalleryTitle:'Gaming corner';
 const description=typeof p.extraGalleryDescription==='string'?p.extraGalleryDescription:'Di luar coding, waktunya push rank.';
 const enabled=p.extraGalleryEnabled!==false;
 $('admin-content').innerHTML='<section class="admin-card"><div class="card-head"><h2>Galeri Tambahan</h2><strong id="gaming-count"></strong></div><p>Ubah judul, deskripsi, dan foto untuk galeri di bawah website. Bisa untuk gaming, hobi, perjalanan, atau aktivitas lainnya.</p>'+
 '<form id="gaming-form"><label class="raka-extra-switch"><input type="checkbox" name="extraGalleryEnabled" role="switch"'+(enabled?' checked':'')+'><span><strong>Tampilkan galeri tambahan</strong><small>Matikan untuk menyembunyikan galeri tanpa menghapus isi.</small></span></label><label>Judul galeri<input name="extraGalleryTitle" type="text" required maxlength="100" value="'+E(title)+'"></label><label>Deskripsi galeri (opsional)<textarea name="extraGalleryDescription" rows="3" maxlength="300">'+E(description)+'</textarea></label><label>Unggah foto (boleh pilih beberapa sekaligus)<input id="gaming-files" type="file" accept="image/jpeg,image/png,image/webp" multiple><small>Maksimal 8 foto; JPG, PNG, atau WebP. Foto diperkecil otomatis.</small></label>'+
 '<div class="gallery-editor-add"><label>Atau URL / path foto<input id="gaming-url" type="text" placeholder="assets/galeri/foto.webp atau https://..."></label><button type="button" class="btn btn-outline" id="gaming-add-url">Tambah URL</button></div>'+
 '<div id="gaming-items"></div>'+saveBtn+'</form></section>';
 renderGamingItems();
}
function addGamingTab(){
 const nav=document.querySelector('.side-nav');if(!nav||nav.querySelector('[data-tab="gaming"]'))return;
 const b=document.createElement('button');b.type='button';b.dataset.tab='gaming';b.textContent='Galeri Tambahan';
 const anchor=nav.querySelector('[data-tab="gallery"]');if(anchor)anchor.after(b);else nav.append(b);
 const style=document.createElement('style');
 style.textContent=`
 #gaming-items{display:grid;gap:12px;margin:16px 0}
 #gaming-items .gallery-editor-item img{aspect-ratio:16/9;object-fit:contain;background:#ece9e1}
 #gaming-form .raka-extra-switch{
  display:flex; align-items:center; gap:13px; margin:0 0 16px; padding:14px;
  border:1px solid #d7d3c9; border-radius:12px; background:#f8f6ef; cursor:pointer;
 }
 #gaming-form .raka-extra-switch input{
  appearance:none; -webkit-appearance:none; display:block; position:relative;
  width:46px; height:26px; padding:0; margin:0; flex:0 0 46px;
  background:#c9c9c2; border:1px solid #aaa99f; border-radius:999px;
  cursor:pointer; transition:background .18s,border-color .18s;
 }
 #gaming-form .raka-extra-switch input::before{
  content:''; position:absolute; left:3px; top:3px; width:18px; height:18px;
  border-radius:50%; background:#fffdfa; box-shadow:0 1px 3px #17171724;
  transition:transform .18s,background .18s;
 }
 #gaming-form .raka-extra-switch input:checked{background:#d5fa33;border-color:#819b20}
 #gaming-form .raka-extra-switch input:checked::before{transform:translateX(20px);background:#171717}
 #gaming-form .raka-extra-switch input:focus-visible{outline:2px solid #819b20;outline-offset:3px}
 #gaming-form .raka-extra-switch strong{display:block;font-size:14px}
 #gaming-form .raka-extra-switch small{font-weight:400;line-height:1.45;margin:3px 0 0}
 @media(prefers-reduced-motion:reduce){#gaming-form .raka-extra-switch input,#gaming-form .raka-extra-switch input::before{transition:none}}
 `;
 document.head.append(style);
}


function render(){
 const p=data.profile,projects=data.projects;
 $('page-title').textContent=labels[tab]+'.';
 document.querySelectorAll('.side-nav button').forEach(b=>b.classList.toggle('selected',b.dataset.tab===tab));
 if(tab==='overview'){
 const published=projects.filter(p=>p.status==='published').length;
 $('admin-content').innerHTML='<div class="stats-admin"><div class="stat"><span>Total proyek</span><strong>'+projects.length+'</strong></div><div class="stat"><span>Dipublikasikan</span><strong>'+published+'</strong></div><div class="stat"><span>Draf</span><strong>'+(projects.length-published)+'</strong></div></div><section class="admin-card"><div class="card-head"><h2>Proyek terbaru</h2><button class="mini-btn" data-tab="projects">Kelola semua</button></div>'+table(projects.slice(0,5))+'</section><section class="admin-card"><h2>Konten portofolio</h2><p>Kelola profil, pengalaman, sertifikat, bisnis, playlist, serta tautan kontak melalui menu di sebelah kiri.</p><div class="actions"><button class="btn btn-outline" data-tab="profile">Edit profil</button><button class="btn btn-outline" id="export-data">Ekspor data.js publik</button>'+(!A.live?'<button class="btn btn-outline" id="reset-data">Reset pratinjau</button>':'')+'</div><p><small>Ekspor meliputi profil publik, sertifikat, playlist, dan proyek yang dipublikasikan saja. Ganti data.js di repository GitHub Pages untuk menerbitkan perubahan tanpa backend.</small></p></section>';
 }else if(tab==='projects')$('admin-content').innerHTML='<section class="admin-card"><div class="card-head"><h2>Semua proyek</h2><button class="mini-btn" id="new-project">+ Tambah proyek</button></div>'+table(projects)+'</section>';
 else if(tab==='profile'){$('admin-content').innerHTML='<section class="admin-card"><h2>Profil &amp; perkenalan</h2><form id="profile-form">'+field('name','Nama lengkap',p.name)+field('role','Peran / tagline',p.role)+area('bio','Perkenalan utama',p.bio)+area('about','Tentang saya',p.about)+area('extra','Bio tambahan',p.extra)+field('interests','Minat (pisahkan dengan koma)',p.interests)+field('photo','URL foto (opsional)',p.photo.startsWith('http')?p.photo:'','url')+'<label>Atau pilih foto profil<input name="photoFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><small>PNG, JPG, WebP atau GIF, maksimal 800 KB.</small></label><div class="image-preview"><img alt="Pratinjau foto" src="'+E(U(p.photo,true)||'assets/raka.webp')+'"></div>'+saveBtn+'</form></section>';keepPhoto=p.photo;}
 else if(tab==='gallery'){renderGalleryPanel(p)}
 else if(tab==='gaming'){renderGamingPanel(p)}
 else if(tab==='certificates')$('admin-content').innerHTML='<section class="admin-card"><h2>Kelola sertifikat</h2><p>Tambahkan sertifikat yang ingin ditampilkan di portofolio. Tutup nomor atau informasi pribadi yang tidak ingin dipublikasikan.</p><form id="certificate-form"><div id="certificate-records" class="record-group">'+certificatesFor(p).map(certificateRecord).join('')+'</div><div class="actions"><button type="button" class="btn btn-outline" id="add-certificate">+ Tambah sertifikat</button>'+saveBtn+'</div></form></section>';
 else if(tab==='journey')$('admin-content').innerHTML='<section class="admin-card"><h2>Pengalaman &amp; pendidikan</h2><form id="journey-form"><div id="journey-records" class="record-group">'+(p.journey||[]).map(recordJourney).join('')+'</div><div class="actions"><button type="button" class="btn btn-outline" id="add-journey">+ Tambah entri</button>'+saveBtn+'</div></form></section>';
 else if(tab==='business')$('admin-content').innerHTML='<section class="admin-card"><h2>Bisnis &amp; keahlian</h2><form id="business-form"><div id="business-records" class="record-group">'+(p.businesses||[]).map(recordBusiness).join('')+'</div><button type="button" id="add-business" class="btn btn-outline">+ Tambah bisnis</button>'+area('skills','Keahlian (pisahkan dengan koma)',(p.skills||[]).join(', '))+saveBtn+'</form></section>';
 else if(tab==='music')$('admin-content').innerHTML='<section class="admin-card"><h2>Kelola playlist musik</h2><p>Gunakan audio yang kamu miliki atau berizin. Unggah MP3 ke folder assets/music di GitHub, atau masukkan URL audio langsung. Tautan Spotify atau YouTube bukan file audio langsung.</p><form id="music-form"><div id="track-records" class="record-group">'+(p.playlist||DEFAULT_PORTFOLIO.profile.playlist||[]).map(recordTrack).join('')+'</div><div class="actions"><button type="button" id="add-track" class="btn btn-outline">+ Tambah lagu</button>'+saveBtn+'</div></form></section>';
 else if(tab==='contact')$('admin-content').innerHTML='<section class="admin-card"><h2>Media sosial &amp; CV</h2><form id="contact-form">'+field('email','Email',p.email,'email')+field('instagram','URL Instagram',p.instagram,'url')+field('linkedin','URL LinkedIn',p.linkedin,'url')+field('github','URL GitHub',p.github,'url')+field('cv','URL PDF CV',p.cv,'url','Kosongkan untuk menggunakan ringkasan CV yang dapat dicetak.')+saveBtn+'</form></section>';
}
function getForm(el){return Object.fromEntries(new FormData(el).entries())}
function readImage(file){return new Promise((resolve,reject)=>{if(!file||!file.size)return resolve('');if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type))return reject(Error('Pilih gambar PNG, JPG, WebP atau GIF.'));if(file.size>800*1024)return reject(Error('Pilih gambar maksimal 800 KB.'));const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('Gambar tidak dapat dibaca'));r.readAsDataURL(file)})}
const PROJECT_GALLERY_LIMIT=5;
let projectGalleryDraft=[],projectGalleryBusy=false,projectGalleryVersion=0;
function projectGalleryFrom(project){
 const entries=Array.isArray(project?.gallery)?project.gallery:[];
 return entries.map(entry=>typeof entry==='string'?{image:entry,caption:''}:entry)
  .filter(x=>x&&U(x.image,true)).map(x=>({image:U(x.image,true),caption:String(x.caption||'').slice(0,100)})).slice(0,PROJECT_GALLERY_LIMIT);
}
function syncProjectGalleryCaptions(){
 document.querySelectorAll('#project-gallery-items [data-project-caption]').forEach(input=>{
  const item=projectGalleryDraft[Number(input.dataset.projectCaption)];
  if(item)item.caption=input.value.trim().slice(0,100);
 });
}
function projectGalleryStatus(message,error=false){
 const status=$('project-gallery-status');if(status){status.textContent=message;status.style.color=error?'#a33125':''}
}
function renderProjectGallery(){
 const list=$('project-gallery-items');if(!list)return;
 const busy=projectGalleryBusy,full=projectGalleryDraft.length>=PROJECT_GALLERY_LIMIT;
 list.innerHTML=projectGalleryDraft.length?projectGalleryDraft.map((item,i)=>
  '<div class="raka-project-gallery-admin-item"><img src="'+E(item.image)+'" alt="Pratinjau foto tambahan '+(i+1)+'">'+
  '<div><strong>Foto tambahan '+(i+1)+'</strong><label>Keterangan (opsional)<input type="text" data-project-caption="'+i+'" maxlength="100" value="'+E(item.caption)+'" placeholder="Contoh: Dashboard admin"></label>'+
  '<div class="row-buttons"><button type="button" class="mini-btn" data-project-gallery-move="'+i+'" data-direction="-1"'+(busy||i===0?' disabled':'')+'>Naik</button>'+
  '<button type="button" class="mini-btn" data-project-gallery-move="'+i+'" data-direction="1"'+(busy||i===projectGalleryDraft.length-1?' disabled':'')+'>Turun</button>'+
  '<button type="button" class="mini-btn danger" data-project-gallery-remove="'+i+'"'+(busy?' disabled':'')+'>Hapus</button></div></div></div>'
 ).join(''):'<p class="empty-text">Belum ada foto tambahan.</p>';
 $('project-gallery-count').textContent=projectGalleryDraft.length+' / '+PROJECT_GALLERY_LIMIT+' foto tambahan';
 $('project-gallery-files').disabled=busy||full;
 $('project-gallery-add-url').disabled=busy||full;
 $('project-gallery-url').disabled=busy||full;
}
function setupProjectGalleryEditor(){
 const preview=$('image-preview');if(!preview||$('project-gallery-editor'))return;
 const editor=document.createElement('div');editor.id='project-gallery-editor';
 editor.innerHTML='<div class="raka-project-gallery-admin-head"><strong>Galeri foto proyek</strong><small id="project-gallery-count"></small></div>'+
 '<p>Thumbnail tetap menjadi foto pertama. Tambahkan sampai 5 screenshot lain untuk detail proyek.</p>'+
 '<label>Unggah foto tambahan (boleh pilih beberapa sekaligus)<input id="project-gallery-files" type="file" accept="image/jpeg,image/png,image/webp" multiple><small>JPG, PNG atau WebP; foto diperkecil otomatis.</small></label>'+
 '<div class="raka-project-gallery-url-row"><label>Atau URL / path aset<input id="project-gallery-url" type="text" placeholder="assets/proyek/dashboard.webp atau https://..."></label><button type="button" class="mini-btn" id="project-gallery-add-url">Tambah URL</button></div>'+
 '<div id="project-gallery-items"></div><small id="project-gallery-status" role="status"></small>';
 preview.after(editor);
 const style=document.createElement('style');
 style.textContent=`
 #project-gallery-editor { margin:16px 0 20px; border:1px solid #d7d3c9; border-radius:14px; padding:14px; background:#f8f6ee; }
 #project-gallery-editor .raka-project-gallery-admin-head { display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap; }
 #project-gallery-editor .raka-project-gallery-admin-head small { margin:0; }
 #project-gallery-editor p { margin:8px 0 12px;font-size:13px;color:#62625b; }
 #project-gallery-editor .raka-project-gallery-url-row { display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap; }
 #project-gallery-editor .raka-project-gallery-url-row label { flex:1 1 230px;margin:0; }
 #project-gallery-editor .raka-project-gallery-url-row button { margin-bottom:3px; }
 #project-gallery-items { display:grid;gap:10px;margin-top:12px; }
 #project-gallery-items .raka-project-gallery-admin-item { display:grid;grid-template-columns:108px minmax(0,1fr);gap:12px;align-items:start;border:1px solid #dedbd0;border-radius:10px;padding:10px;background:#fffdfa; }
 #project-gallery-items img { width:100%;aspect-ratio:4/3;object-fit:contain;border-radius:6px;background:#ece9e1; }
 #project-gallery-items label { margin:6px 0; }
 #project-gallery-items strong { font-size:14px; }
 #project-gallery-items .row-buttons { display:flex;gap:6px;flex-wrap:wrap; }
 #project-gallery-status { display:block; margin-top:8px; }
 @media(max-width:480px){#project-gallery-items .raka-project-gallery-admin-item{grid-template-columns:75px minmax(0,1fr);gap:9px;padding:8px}}
 `;
 document.head.append(style);
 $('project-gallery-files').addEventListener('change',async e=>{
  const input=e.target,files=Array.from(input.files||[]);
  if(!files.length||projectGalleryBusy)return;
  syncProjectGalleryCaptions();
  const version=projectGalleryVersion,available=PROJECT_GALLERY_LIMIT-projectGalleryDraft.length,selected=files.slice(0,available);
  if(!selected.length){input.value='';projectGalleryStatus('Galeri sudah penuh.',true);return;}
  const save=$('project-form').querySelector('button[type=submit]');
  projectGalleryBusy=true;save.disabled=true;renderProjectGallery();projectGalleryStatus('Memproses foto...');
  let added=0;const errors=[];
  try{
   for(const file of selected){
    try{
     const image=await resizeGalleryImage(file);
     if(version!==projectGalleryVersion)return;
     if(projectGalleryDraft.some(item=>item.image===image)){errors.push(file.name+': foto sudah ada.');continue}
     projectGalleryDraft.push({image,caption:''});added++;
    }catch(err){if(version!==projectGalleryVersion)return;errors.push(file.name+': '+err.message)}
   }
  }finally{
   if(version===projectGalleryVersion){
    projectGalleryBusy=false;save.disabled=false;input.value='';renderProjectGallery();
    const skipped=files.length-selected.length;
    projectGalleryStatus(added+' foto ditambahkan.'+(skipped?' '+skipped+' foto melewati batas.':'')+(errors.length?' '+errors.join(' | '):''),errors.length>0);
   }
  }
 });
 editor.addEventListener('click',e=>{
  const button=e.target.closest('button');if(!button||projectGalleryBusy)return;
  syncProjectGalleryCaptions();
  if(button.id==='project-gallery-add-url'){
   const input=$('project-gallery-url'),image=U(input.value.trim(),true);
   if(!image){projectGalleryStatus('Masukkan URL atau path aset gambar yang valid.',true);return}
   if(projectGalleryDraft.length>=PROJECT_GALLERY_LIMIT){projectGalleryStatus('Galeri sudah penuh.',true);return}
   if(projectGalleryDraft.some(item=>item.image===image)){projectGalleryStatus('Foto tersebut sudah ada.',true);return}
   projectGalleryDraft.push({image,caption:''});input.value='';renderProjectGallery();projectGalleryStatus('Foto ditambahkan.');return;
  }
  if(button.dataset.projectGalleryRemove!==undefined){
   projectGalleryDraft.splice(Number(button.dataset.projectGalleryRemove),1);renderProjectGallery();projectGalleryStatus('');return;
  }
  if(button.dataset.projectGalleryMove!==undefined){
   const i=Number(button.dataset.projectGalleryMove),j=i+Number(button.dataset.direction);
   if(i>=0&&i<projectGalleryDraft.length&&j>=0&&j<projectGalleryDraft.length){
    [projectGalleryDraft[i],projectGalleryDraft[j]]=[projectGalleryDraft[j],projectGalleryDraft[i]];
   }
   renderProjectGallery();return;
  }
 });
 $('edit-dialog').addEventListener('close',()=>{
  projectGalleryVersion++;projectGalleryBusy=false;
  $('project-form').querySelector('button[type=submit]').disabled=false;
 });
}
function openProjectGallery(project){
 setupProjectGalleryEditor();projectGalleryVersion++;projectGalleryBusy=false;
 projectGalleryDraft=projectGalleryFrom(project);
 $('project-gallery-files').value='';$('project-gallery-url').value='';
 $('project-form').querySelector('button[type=submit]').disabled=false;
 renderProjectGallery();projectGalleryStatus('');
}
function collectProjectGallery(){
 syncProjectGalleryCaptions();
 return projectGalleryDraft.map(item=>({image:U(item.image,true),caption:String(item.caption||'').trim().slice(0,100)})).filter(item=>item.image).slice(0,PROJECT_GALLERY_LIMIT);
}

function safeProjectFields(v){for(const key of ['image','demo','github'])if(v[key]&&!U(v[key],key==='image'))throw Error('URL '+key+' tidak valid. Gunakan http/https atau path assets/.')}
function openProject(p){
 editId=p?.id||null;imageData=p?.image||'';$('modal-error').textContent='';$('modal-title').textContent=p?'Edit proyek.':'Tambah proyek.';
 const f=$('project-form');f.reset();
 const defaults={title:'',category:'Aplikasi Web',description:'',details:'',stack:'',stage:'Proyek pribadi',year:'2026',image:'',demo:'',github:'',status:'published',order:Math.max(0,...data.projects.map(p=>Number(p.order)||0))+1};
 const v={...defaults,...p};for(const [k,val]of Object.entries(v))if(f.elements[k]&&k!=='image')f.elements[k].value=val??'';
 f.elements.image.type='text';
 f.elements.image.placeholder='https://... atau assets/proyek.webp';
 f.elements.image.value=String(imageData).startsWith('data:')?'':imageData;
 const preview=$('image-preview');preview.hidden=!U(imageData,true);preview.innerHTML=preview.hidden?'':'<img alt="Pratinjau thumbnail" src="'+E(U(imageData,true))+'">';
 openProjectGallery(p);
 $('edit-dialog').showModal();
}
async function refresh(){data=await A.getData(true);render()}
async function start(){if(A.live&&!A.isSignedIn()){$('login-screen').hidden=false;return}
 $('login-screen').hidden=true;$('admin-app').hidden=false;
 $('mode-label').textContent=A.live?'Backend online terhubung':'Mode pratinjau lokal';
 $('mode-banner').innerHTML=A.live?'<strong>Mode online.</strong> Perubahan yang dipublikasikan akan terlihat oleh semua pengunjung.':'<strong>Mode pratinjau.</strong> Perubahan hanya tersimpan di browser ini. Ekspor data.js publik untuk GitHub Pages, atau aktifkan Supabase untuk login admin yang aman dan perubahan online.';
 $('logout').hidden=!A.live;
 try{await refresh()}catch(e){notify(e.message,true);if(A.live){A.logout();$('admin-app').hidden=true;$('login-screen').hidden=false;$('login-error').textContent=e.message}}
}
$('login-form').addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,v=getForm(f),btn=f.querySelector('button');btn.disabled=true;$('login-error').textContent='';try{await A.login(v.email,v.password);f.reset();await start()}catch(err){$('login-error').textContent=err.message}finally{btn.disabled=false}});
$('logout').addEventListener('click',()=>{A.logout();$('admin-app').hidden=true;start()});
$('add-project').addEventListener('click',()=>openProject());
$('cancel-project').addEventListener('click',()=>$('edit-dialog').close());
$('edit-dialog').addEventListener('click',e=>{if(e.target===$('edit-dialog'))$('edit-dialog').close()});
$('project-form').elements.imageFile.addEventListener('change',async e=>{try{const image=await readImage(e.target.files[0]);if(image){imageData=image;$('project-form').elements.image.value='';$('image-preview').innerHTML='<img alt="Pratinjau thumbnail" src="'+E(image)+'">';$('image-preview').hidden=false}}catch(err){$('modal-error').textContent=err.message}});
$('project-form').addEventListener('submit',async e=>{
 e.preventDefault();if(projectGalleryBusy)return;const form=e.currentTarget;const v=getForm(form),btn=form.querySelector('button[type=submit]');btn.disabled=true;
 try{
  const original=data.projects.find(p=>p.id===editId);const uploaded=await readImage(v.imageFile);delete v.imageFile;
  v.image=uploaded||v.image||(imageData.startsWith('data:')?imageData:'');v.order=Number(v.order)||0;safeProjectFields(v);
  v.title=v.title.trim();v.category=v.category.trim();if(!v.title||!v.category||!v.description.trim())throw Error('Isi nama proyek, kategori, dan deskripsi.');
  const id=editId||(globalThis.crypto?.randomUUID?.()||'project-'+Date.now()+'-'+Math.random().toString(36).slice(2));
  await A.saveProject({...original,...v,id,gallery:collectProjectGallery(),theme:original?.theme||'generic'});$('edit-dialog').close();tab='projects';await refresh();notify('Proyek disimpan.');
 }catch(err){$('modal-error').textContent=err.message}finally{btn.disabled=false}
});
document.getElementById('admin-app').addEventListener('click',async e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.tab){if(galleryBusy||gamingBusy){notify('Tunggu proses foto selesai.');return}tab=btn.dataset.tab;render();return}
 if(btn.id==='gaming-add-url'||btn.dataset.gamingRemove!==undefined||btn.dataset.gamingMove!==undefined){
  if(gamingBusy)return;syncGamingCaptions();
  if(btn.id==='gaming-add-url'){
   const image=U($('gaming-url').value.trim(),true);
   if(!image){notify('Masukkan URL atau path foto yang valid.',true);return}
   if(gamingDraft.length>=GAMING_LIMIT)return;
   if(gamingDraft.some(item=>item.image===image)){notify('Foto sudah ada.',true);return}
   gamingDraft.push({image,caption:''});$('gaming-url').value='';
  }else if(btn.dataset.gamingRemove!==undefined)gamingDraft.splice(Number(btn.dataset.gamingRemove),1);
  else{const i=Number(btn.dataset.gamingMove),j=i+Number(btn.dataset.direction);if(i>=0&&i<gamingDraft.length&&j>=0&&j<gamingDraft.length)[gamingDraft[i],gamingDraft[j]]=[gamingDraft[j],gamingDraft[i]]}
  renderGamingItems();return
 }
 if(btn.id==='gallery-add-url'||btn.id==='gallery-add-profile'||btn.dataset.galleryRemove!==undefined||btn.dataset.galleryMove!==undefined){
  if(galleryBusy)return;syncGalleryCaptions();
  if(btn.id==='gallery-add-url'){const url=$('gallery-url').value.trim();if(!U(url,true)){notify('Masukkan URL atau path foto yang valid.',true);return}if(galleryDraft.length>=GALLERY_LIMIT)return;galleryDraft.push({image:url,caption:'',useProfile:false});$('gallery-url').value=''}
  else if(btn.id==='gallery-add-profile'){if(galleryDraft.length>=GALLERY_LIMIT||galleryDraft.some(x=>x.useProfile))return;galleryDraft.push({image:'',caption:'Itu saya!',useProfile:true})}
  else if(btn.dataset.galleryRemove!==undefined){galleryDraft.splice(Number(btn.dataset.galleryRemove),1)}
  else{const i=Number(btn.dataset.galleryMove),j=i+Number(btn.dataset.direction);if(i>=0&&i<galleryDraft.length&&j>=0&&j<galleryDraft.length)[galleryDraft[i],galleryDraft[j]]=[galleryDraft[j],galleryDraft[i]]}
  renderGalleryItems();return
 }
 if(btn.id==='new-project'){openProject();return}
 if(btn.dataset.edit){openProject(data.projects.find(p=>p.id===btn.dataset.edit));return}
 if(btn.dataset.removeLogo!==undefined){const row=btn.closest('[data-record="business"]');row.dataset.logo='';row.querySelector('[name="logoFile"]').value='';row.querySelector('[name="logoUrl"]').value='';setLogoPreview(row,'');return}
 if(btn.dataset.removeCertificateImage!==undefined){const row=btn.closest('[data-record="certificate"]');row.dataset.certificateImage='';row.querySelector('[name="certificateFile"]').value='';row.querySelector('[name="certificateUrl"]').value='';row.querySelector('[data-certificate-preview]').innerHTML=certificatePreview('');return}
 if(btn.id==='add-certificate'){$('certificate-records').insertAdjacentHTML('beforeend',certificateRecord());return}
 if(btn.dataset.remove!==undefined){btn.closest('.record').remove();return}
 if(btn.id==='add-journey'){$('journey-records').insertAdjacentHTML('beforeend',recordJourney());return}
 if(btn.id==='add-track'){$('track-records').insertAdjacentHTML('beforeend',recordTrack());return}
 if(btn.id==='add-business'){$('business-records').insertAdjacentHTML('beforeend',recordBusiness());return}
 if(btn.id==='export-data'){const profile={...data.profile};const publicData={profile,projects:data.projects.filter(p=>p.status==='published')};const blob=new Blob(['window.DEFAULT_PORTFOLIO = '+JSON.stringify(publicData,null,2)+';\n'],{type:'text/javascript'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='data.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Data publik berhasil diekspor.');return}
 if(btn.id==='reset-data'){if(confirm('Reset perubahan pratinjau lokal ke data awal?')){A.resetLocal();await refresh();notify('Pratinjau direset.')}return}
 if(btn.dataset.delete||btn.dataset.toggle){try{const p=data.projects.find(p=>p.id===(btn.dataset.delete||btn.dataset.toggle));if(!p)return;
  if(btn.dataset.delete){if(!confirm('Hapus "'+p.title+'"? Tindakan ini tidak bisa dibatalkan.'))return;await A.deleteProject(p.id);notify('Proyek dihapus.')}
  else{await A.saveProject({...p,status:p.status==='published'?'draft':'published'});notify('Status proyek diperbarui.')}await refresh()
 }catch(err){notify(err.message,true)}}
});
$('admin-content').addEventListener('change',async e=>{
 const input=e.target;
 if(input.id==='gaming-files'){
  if(gamingBusy)return;
  syncGamingCaptions();const files=Array.from(input.files||[]);if(!files.length)return;
  const available=GAMING_LIMIT-gamingDraft.length,selected=files.slice(0,available);
  if(!selected.length){input.value='';notify('Galeri tambahan sudah penuh.',true);return}
  const form=$('gaming-form'),save=form.querySelector('button[type=submit]');
  gamingBusy=true;save.disabled=true;renderGamingItems();$('gaming-count').textContent='Memproses foto...';
  let added=0;const errors=[];
  try{
   for(const file of selected){
    try{const image=await resizeGalleryImage(file);if(gamingDraft.some(item=>item.image===image)){errors.push(file.name+': foto sudah ada.');continue}gamingDraft.push({image,caption:''});added++}
    catch(err){errors.push(file.name+': '+err.message)}
   }
  }finally{gamingBusy=false;input.value='';save.disabled=false;renderGamingItems()}
  const skipped=files.length-selected.length;
  notify(added+' foto ditambahkan.'+(skipped?' '+skipped+' foto tidak dimuat karena batas 8.':'')+(errors.length?' '+errors.join(' | '):''),errors.length>0);
  return
 }
 if(input.id==='gallery-files'){
  if(galleryBusy)return;
  syncGalleryCaptions();const files=Array.from(input.files||[]);if(!files.length)return;
  const remaining=GALLERY_LIMIT-galleryDraft.length;
  if(!remaining){input.value='';notify('Galeri sudah penuh.',true);return}
  const form=$('gallery-form'),save=form.querySelector('button[type=submit]');
  galleryBusy=true;input.disabled=true;save.disabled=true;
  $('gallery-count').textContent='Memproses foto...';
  let added=0;const errors=[];
  try{
   for(const file of files.slice(0,remaining)){try{const image=await resizeGalleryImage(file);galleryDraft.push({image,caption:'',useProfile:false});added++}catch(err){errors.push(file.name+': '+err.message)}}
  }finally{galleryBusy=false;input.value='';save.disabled=false;renderGalleryItems()}
  const skipped=files.length-Math.min(files.length,remaining);
  notify(added+' foto ditambahkan.'+(skipped?' '+skipped+' foto tidak dimuat karena batas 6.':'')+(errors.length?' '+errors.join(' | '):''),errors.length>0);
  return
 }
 if(input.name==='certificateFile'||input.name==='certificateUrl'){
  const row=input.closest('[data-record="certificate"]');if(!row)return;
  try{
   if(input.name==='certificateFile'){const file=input.files[0];const image=await certificateImage(file);if(image&&input.files[0]===file){row.dataset.certificateImage=image;row.querySelector('[name="certificateUrl"]').value='';row.querySelector('[data-certificate-preview]').innerHTML=certificatePreview(image)}}
   else {const url=input.value.trim();if(url&&!U(url,true))throw Error('URL gambar sertifikat tidak valid.');row.querySelector('[name="certificateFile"]').value='';row.dataset.certificateImage=url;row.querySelector('[data-certificate-preview]').innerHTML=certificatePreview(url)}
  }catch(error){if(input.name==='certificateFile')input.value='';notify(error.message,true)}
  return
 }
 if(input.name!=='logoFile'&&input.name!=='logoUrl')return;
 const row=input.closest('[data-record="business"]');if(!row)return;
 try{
  if(input.name==='logoFile'){const file=input.files[0];const image=await readLogo(file);if(image&&input.files[0]===file){row.querySelector('[name="logoUrl"]').value='';setLogoPreview(row,image)}}
  else{const url=input.value.trim();if(url&&!U(url,true))throw Error('URL logo tidak valid.');row.querySelector('[name="logoFile"]').value='';setLogoPreview(row,url||row.dataset.logo)}
 }catch(error){if(input.name==='logoFile')input.value='';notify(error.message,true)}
});
$('admin-content').addEventListener('submit',async e=>{
 const f=e.target;if(!['profile-form','journey-form','business-form','contact-form','music-form','gallery-form','certificate-form','gaming-form'].includes(f.id))return;e.preventDefault();
 if((f.id==='gallery-form'&&galleryBusy)||(f.id==='gaming-form'&&gamingBusy))return;const btn=f.querySelector('button[type=submit]');btn.disabled=true;
 try{
  let p={...data.profile};
  if(f.id==='profile-form'){const v=getForm(f);v.photo=await readImage(v.photoFile)||v.photo||keepPhoto;delete v.photoFile;if(!U(v.photo,true))throw Error('URL foto profil tidak valid');Object.assign(p,v)}
  if(f.id==='contact-form'){const v=getForm(f);for(const key of ['instagram','linkedin','github','cv'])if(v[key]&&!U(v[key]))throw Error('URL '+key+' tidak valid.');Object.assign(p,v)}
  if(f.id==='gallery-form'){syncGalleryCaptions();p.gallery=galleryDraft.map(x=>({useProfile:!!x.useProfile,image:x.useProfile?'':U(x.image,true),caption:String(x.caption||'').slice(0,90)})).filter(x=>x.useProfile||x.image).slice(0,GALLERY_LIMIT)}
  if(f.id==='journey-form'){p.journey=[...f.querySelectorAll('[data-record]')].map(row=>Object.fromEntries([...row.querySelectorAll('input,textarea')].map(el=>[el.name,el.value]))).filter(r=>r.title.trim())}
  if(f.id==='business-form'){p.businesses=(await Promise.all([...f.querySelectorAll('[data-record="business"]')].map(collectBusiness))).filter(r=>r.name.trim());p.skills=String(getForm(f).skills).split(',').map(s=>s.trim()).filter(Boolean)}
  if(f.id==='music-form'){const tracks=[...f.querySelectorAll('[data-record="track"]')].map(row=>Object.fromEntries([...row.querySelectorAll('input')].map(el=>[el.name,el.value.trim()]))).filter(t=>t.title||t.source);for(const t of tracks){if(!t.title||!U(t.source))throw Error('Setiap lagu harus memiliki judul dan path atau URL audio yang valid.')}p.playlist=tracks}
  if(f.id==='certificate-form'){p.certificates=await Promise.all([...f.querySelectorAll('[data-record="certificate"]')].map(collectCertificate))}
  if(f.id==='gaming-form'){
   const v=getForm(f),title=String(v.extraGalleryTitle||'').trim(),description=String(v.extraGalleryDescription||'').trim();
   if(!title)throw Error('Isi judul galeri.');
   p.extraGalleryTitle=title.slice(0,100);p.extraGalleryDescription=description.slice(0,300);
   p.extraGalleryEnabled=Boolean(f.elements.extraGalleryEnabled.checked);
   p.gamingGallery=collectGaming();
  }
  await A.saveProfile(p);await refresh();notify('Perubahan disimpan.');
 }catch(err){notify(err.message,true)}finally{btn.disabled=false}
});
addGalleryTab();
addGamingTab();
addCertificateTab();
start();
})();
