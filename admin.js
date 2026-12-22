(function(){
const A=PortfolioAPI,E=A.escape,U=A.safeUrl,$=id=>document.getElementById(id);
let data,tab='overview',editId=null,imageData='',keepPhoto='',messageTimer;
const labels={overview:'Ringkasan',projects:'Proyek',profile:'Profil & Tentang',gallery:'Galeri Foto',journey:'Perjalanan',business:'Bisnis & Keahlian',music:'Playlist Musik',contact:'Kontak & CV'};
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

function render(){
 const p=data.profile,projects=data.projects;
 $('page-title').textContent=labels[tab]+'.';
 document.querySelectorAll('.side-nav button').forEach(b=>b.classList.toggle('selected',b.dataset.tab===tab));
 if(tab==='overview'){
 const published=projects.filter(p=>p.status==='published').length;
 $('admin-content').innerHTML='<div class="stats-admin"><div class="stat"><span>Total proyek</span><strong>'+projects.length+'</strong></div><div class="stat"><span>Dipublikasikan</span><strong>'+published+'</strong></div><div class="stat"><span>Draf</span><strong>'+(projects.length-published)+'</strong></div></div><section class="admin-card"><div class="card-head"><h2>Proyek terbaru</h2><button class="mini-btn" data-tab="projects">Kelola semua</button></div>'+table(projects.slice(0,5))+'</section><section class="admin-card"><h2>Konten portofolio</h2><p>Kelola profil, pengalaman, bisnis, playlist, serta tautan kontak melalui menu di sebelah kiri.</p><div class="actions"><button class="btn btn-outline" data-tab="profile">Edit profil</button><button class="btn btn-outline" id="export-data">Ekspor data.js publik</button>'+(!A.live?'<button class="btn btn-outline" id="reset-data">Reset pratinjau</button>':'')+'</div><p><small>Ekspor meliputi profil publik, playlist, dan proyek yang dipublikasikan saja. Ganti data.js di repository GitHub Pages untuk menerbitkan perubahan tanpa backend.</small></p></section>';
 }else if(tab==='projects')$('admin-content').innerHTML='<section class="admin-card"><div class="card-head"><h2>Semua proyek</h2><button class="mini-btn" id="new-project">+ Tambah proyek</button></div>'+table(projects)+'</section>';
 else if(tab==='profile'){$('admin-content').innerHTML='<section class="admin-card"><h2>Profil &amp; perkenalan</h2><form id="profile-form">'+field('name','Nama lengkap',p.name)+field('role','Peran / tagline',p.role)+area('bio','Perkenalan utama',p.bio)+area('about','Tentang saya',p.about)+area('extra','Bio tambahan',p.extra)+field('interests','Minat (pisahkan dengan koma)',p.interests)+field('photo','URL foto (opsional)',p.photo.startsWith('http')?p.photo:'','url')+'<label>Atau pilih foto profil<input name="photoFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><small>PNG, JPG, WebP atau GIF, maksimal 800 KB.</small></label><div class="image-preview"><img alt="Pratinjau foto" src="'+E(U(p.photo,true)||'assets/raka.webp')+'"></div>'+saveBtn+'</form></section>';keepPhoto=p.photo;}
 else if(tab==='gallery'){renderGalleryPanel(p)}
 else if(tab==='journey')$('admin-content').innerHTML='<section class="admin-card"><h2>Pengalaman &amp; pendidikan</h2><form id="journey-form"><div id="journey-records" class="record-group">'+(p.journey||[]).map(recordJourney).join('')+'</div><div class="actions"><button type="button" class="btn btn-outline" id="add-journey">+ Tambah entri</button>'+saveBtn+'</div></form></section>';
 else if(tab==='business')$('admin-content').innerHTML='<section class="admin-card"><h2>Bisnis &amp; keahlian</h2><form id="business-form"><div id="business-records" class="record-group">'+(p.businesses||[]).map(recordBusiness).join('')+'</div><button type="button" id="add-business" class="btn btn-outline">+ Tambah bisnis</button>'+area('skills','Keahlian (pisahkan dengan koma)',(p.skills||[]).join(', '))+saveBtn+'</form></section>';
 else if(tab==='music')$('admin-content').innerHTML='<section class="admin-card"><h2>Kelola playlist musik</h2><p>Gunakan audio yang kamu miliki atau berizin. Unggah MP3 ke folder assets/music di GitHub, atau masukkan URL audio langsung. Tautan Spotify atau YouTube bukan file audio langsung.</p><form id="music-form"><div id="track-records" class="record-group">'+(p.playlist||DEFAULT_PORTFOLIO.profile.playlist||[]).map(recordTrack).join('')+'</div><div class="actions"><button type="button" id="add-track" class="btn btn-outline">+ Tambah lagu</button>'+saveBtn+'</div></form></section>';
 else if(tab==='contact')$('admin-content').innerHTML='<section class="admin-card"><h2>Media sosial &amp; CV</h2><form id="contact-form">'+field('email','Email',p.email,'email')+field('instagram','URL Instagram',p.instagram,'url')+field('linkedin','URL LinkedIn',p.linkedin,'url')+field('github','URL GitHub',p.github,'url')+field('cv','URL PDF CV',p.cv,'url','Kosongkan untuk menggunakan ringkasan CV yang dapat dicetak.')+saveBtn+'</form></section>';
}
function getForm(el){return Object.fromEntries(new FormData(el).entries())}
function readImage(file){return new Promise((resolve,reject)=>{if(!file||!file.size)return resolve('');if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type))return reject(Error('Pilih gambar PNG, JPG, WebP atau GIF.'));if(file.size>800*1024)return reject(Error('Pilih gambar maksimal 800 KB.'));const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('Gambar tidak dapat dibaca'));r.readAsDataURL(file)})}
function safeProjectFields(v){for(const key of ['image','demo','github'])if(v[key]&&!U(v[key],key==='image'))throw Error('URL '+key+' tidak valid. Gunakan http atau https.')}
function openProject(p){
 editId=p?.id||null;imageData=p?.image||'';$('modal-error').textContent='';$('modal-title').textContent=p?'Edit proyek.':'Tambah proyek.';
 const f=$('project-form');f.reset();
 const defaults={title:'',category:'Aplikasi Web',description:'',details:'',stack:'',stage:'Proyek pribadi',year:'2026',image:'',demo:'',github:'',status:'published',order:Math.max(0,...data.projects.map(p=>Number(p.order)||0))+1};
 const v={...defaults,...p};for(const [k,val]of Object.entries(v))if(f.elements[k]&&k!=='image')f.elements[k].value=val??'';
 f.elements.image.value=String(imageData).startsWith('http')?imageData:'';
 const preview=$('image-preview');preview.hidden=!U(imageData,true);preview.innerHTML=preview.hidden?'':'<img alt="Pratinjau thumbnail" src="'+E(U(imageData,true))+'">';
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
 e.preventDefault();const form=e.currentTarget;const v=getForm(form),btn=form.querySelector('button[type=submit]');btn.disabled=true;
 try{
  const original=data.projects.find(p=>p.id===editId);const uploaded=await readImage(v.imageFile);delete v.imageFile;
  v.image=uploaded||v.image||(imageData.startsWith('data:')?imageData:'');v.order=Number(v.order)||0;safeProjectFields(v);
  v.title=v.title.trim();v.category=v.category.trim();if(!v.title||!v.category||!v.description.trim())throw Error('Isi nama proyek, kategori, dan deskripsi.');
  const id=editId||(globalThis.crypto?.randomUUID?.()||'project-'+Date.now()+'-'+Math.random().toString(36).slice(2));
  await A.saveProject({...v,id,theme:original?.theme||'generic'});$('edit-dialog').close();tab='projects';await refresh();notify('Proyek disimpan.');
 }catch(err){$('modal-error').textContent=err.message}finally{btn.disabled=false}
});
document.getElementById('admin-app').addEventListener('click',async e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.tab){if(galleryBusy){notify('Tunggu proses foto selesai.');return}tab=btn.dataset.tab;render();return}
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
 if(btn.dataset.remove!==undefined){btn.closest('.record').remove();return}
 if(btn.id==='add-journey'){$('journey-records').insertAdjacentHTML('beforeend',recordJourney());return}
 if(btn.id==='add-track'){$('track-records').insertAdjacentHTML('beforeend',recordTrack());return}
 if(btn.id==='add-business'){$('business-records').insertAdjacentHTML('beforeend',recordBusiness());return}
 if(btn.id==='export-data'){const profile={...data.profile};delete profile.certificates;const publicData={profile,projects:data.projects.filter(p=>p.status==='published')};const blob=new Blob(['window.DEFAULT_PORTFOLIO = '+JSON.stringify(publicData,null,2)+';\n'],{type:'text/javascript'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='data.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Data publik berhasil diekspor.');return}
 if(btn.id==='reset-data'){if(confirm('Reset perubahan pratinjau lokal ke data awal?')){A.resetLocal();await refresh();notify('Pratinjau direset.')}return}
 if(btn.dataset.delete||btn.dataset.toggle){try{const p=data.projects.find(p=>p.id===(btn.dataset.delete||btn.dataset.toggle));if(!p)return;
  if(btn.dataset.delete){if(!confirm('Hapus "'+p.title+'"? Tindakan ini tidak bisa dibatalkan.'))return;await A.deleteProject(p.id);notify('Proyek dihapus.')}
  else{await A.saveProject({...p,status:p.status==='published'?'draft':'published'});notify('Status proyek diperbarui.')}await refresh()
 }catch(err){notify(err.message,true)}}
});
$('admin-content').addEventListener('change',async e=>{
 const input=e.target;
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
 if(input.name!=='logoFile'&&input.name!=='logoUrl')return;
 const row=input.closest('[data-record="business"]');if(!row)return;
 try{
  if(input.name==='logoFile'){const file=input.files[0];const image=await readLogo(file);if(image&&input.files[0]===file){row.querySelector('[name="logoUrl"]').value='';setLogoPreview(row,image)}}
  else{const url=input.value.trim();if(url&&!U(url,true))throw Error('URL logo tidak valid.');row.querySelector('[name="logoFile"]').value='';setLogoPreview(row,url||row.dataset.logo)}
 }catch(error){if(input.name==='logoFile')input.value='';notify(error.message,true)}
});
$('admin-content').addEventListener('submit',async e=>{
 const f=e.target;if(!['profile-form','journey-form','business-form','contact-form','music-form','gallery-form'].includes(f.id))return;e.preventDefault();
 if(f.id==='gallery-form'&&galleryBusy)return;const btn=f.querySelector('button[type=submit]');btn.disabled=true;
 try{
  let p={...data.profile};
  if(f.id==='profile-form'){const v=getForm(f);v.photo=await readImage(v.photoFile)||v.photo||keepPhoto;delete v.photoFile;if(!U(v.photo,true))throw Error('URL foto profil tidak valid');Object.assign(p,v)}
  if(f.id==='contact-form'){const v=getForm(f);for(const key of ['instagram','linkedin','github','cv'])if(v[key]&&!U(v[key]))throw Error('URL '+key+' tidak valid.');Object.assign(p,v)}
  if(f.id==='gallery-form'){syncGalleryCaptions();p.gallery=galleryDraft.map(x=>({useProfile:!!x.useProfile,image:x.useProfile?'':U(x.image,true),caption:String(x.caption||'').slice(0,90)})).filter(x=>x.useProfile||x.image).slice(0,GALLERY_LIMIT)}
  if(f.id==='journey-form'){p.journey=[...f.querySelectorAll('[data-record]')].map(row=>Object.fromEntries([...row.querySelectorAll('input,textarea')].map(el=>[el.name,el.value]))).filter(r=>r.title.trim())}
  if(f.id==='business-form'){p.businesses=(await Promise.all([...f.querySelectorAll('[data-record="business"]')].map(collectBusiness))).filter(r=>r.name.trim());p.skills=String(getForm(f).skills).split(',').map(s=>s.trim()).filter(Boolean)}
  if(f.id==='music-form'){const tracks=[...f.querySelectorAll('[data-record="track"]')].map(row=>Object.fromEntries([...row.querySelectorAll('input')].map(el=>[el.name,el.value.trim()]))).filter(t=>t.title||t.source);for(const t of tracks){if(!t.title||!U(t.source))throw Error('Setiap lagu harus memiliki judul dan path atau URL audio yang valid.')}p.playlist=tracks}
  await A.saveProfile(p);await refresh();notify('Perubahan disimpan.');
 }catch(err){notify(err.message,true)}finally{btn.disabled=false}
});
addGalleryTab();
start();
})();
