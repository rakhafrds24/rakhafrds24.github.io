(function(){
const A=PortfolioAPI,E=A.escape,U=A.safeUrl,$=id=>document.getElementById(id);
let data,tab='overview',editId=null,imageData='',keepPhoto='',messageTimer;
const labels={overview:'Ringkasan',projects:'Proyek',profile:'Profil & Tentang',journey:'Perjalanan',business:'Bisnis & Keahlian',music:'Playlist Musik',contact:'Kontak & CV'};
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
function render(){
 const p=data.profile,projects=data.projects;
 $('page-title').textContent=labels[tab]+'.';
 document.querySelectorAll('.side-nav button').forEach(b=>b.classList.toggle('selected',b.dataset.tab===tab));
 if(tab==='overview'){
 const published=projects.filter(p=>p.status==='published').length;
 $('admin-content').innerHTML='<div class="stats-admin"><div class="stat"><span>Total proyek</span><strong>'+projects.length+'</strong></div><div class="stat"><span>Dipublikasikan</span><strong>'+published+'</strong></div><div class="stat"><span>Draf</span><strong>'+(projects.length-published)+'</strong></div></div><section class="admin-card"><div class="card-head"><h2>Proyek terbaru</h2><button class="mini-btn" data-tab="projects">Kelola semua</button></div>'+table(projects.slice(0,5))+'</section><section class="admin-card"><h2>Konten portofolio</h2><p>Kelola profil, pengalaman, bisnis, playlist, serta tautan kontak melalui menu di sebelah kiri.</p><div class="actions"><button class="btn btn-outline" data-tab="profile">Edit profil</button><button class="btn btn-outline" id="export-data">Ekspor data.js publik</button>'+(!A.live?'<button class="btn btn-outline" id="reset-data">Reset pratinjau</button>':'')+'</div><p><small>Ekspor meliputi profil publik, playlist, dan proyek yang dipublikasikan saja. Ganti data.js di repository GitHub Pages untuk menerbitkan perubahan tanpa backend.</small></p></section>';
 }else if(tab==='projects')$('admin-content').innerHTML='<section class="admin-card"><div class="card-head"><h2>Semua proyek</h2><button class="mini-btn" id="new-project">+ Tambah proyek</button></div>'+table(projects)+'</section>';
 else if(tab==='profile'){$('admin-content').innerHTML='<section class="admin-card"><h2>Profil &amp; perkenalan</h2><form id="profile-form">'+field('name','Nama lengkap',p.name)+field('role','Peran / tagline',p.role)+area('bio','Perkenalan utama',p.bio)+area('about','Tentang saya',p.about)+area('extra','Bio tambahan',p.extra)+field('interests','Minat (pisahkan dengan koma)',p.interests)+field('photo','URL foto (opsional)',p.photo.startsWith('http')?p.photo:'','url')+'<label>Atau pilih foto profil<input name="photoFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><small>PNG, JPG, WebP atau GIF, maksimal 800 KB.</small></label><div class="image-preview"><img alt="Pratinjau foto" src="'+E(U(p.photo,true)||'assets/raka.webp')+'"></div>'+saveBtn+'</form></section>';keepPhoto=p.photo;}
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
 if(btn.dataset.tab){tab=btn.dataset.tab;render();return}
 if(btn.id==='new-project'){openProject();return}
 if(btn.dataset.edit){openProject(data.projects.find(p=>p.id===btn.dataset.edit));return}
 if(btn.dataset.removeLogo!==undefined){const row=btn.closest('[data-record="business"]');row.dataset.logo='';row.querySelector('[name="logoFile"]').value='';row.querySelector('[name="logoUrl"]').value='';setLogoPreview(row,'');return}
 if(btn.dataset.remove!==undefined){btn.closest('.record').remove();return}
 if(btn.id==='add-journey'){$('journey-records').insertAdjacentHTML('beforeend',recordJourney());return}
 if(btn.id==='add-track'){$('track-records').insertAdjacentHTML('beforeend',recordTrack());return}
 if(btn.id==='add-business'){$('business-records').insertAdjacentHTML('beforeend',recordBusiness());return}
 if(btn.id==='export-data'){const publicData={profile:data.profile,projects:data.projects.filter(p=>p.status==='published')};const blob=new Blob(['window.DEFAULT_PORTFOLIO = '+JSON.stringify(publicData,null,2)+';\n'],{type:'text/javascript'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='data.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Data publik berhasil diekspor.');return}
 if(btn.id==='reset-data'){if(confirm('Reset perubahan pratinjau lokal ke data awal?')){A.resetLocal();await refresh();notify('Pratinjau direset.')}return}
 if(btn.dataset.delete||btn.dataset.toggle){try{const p=data.projects.find(p=>p.id===(btn.dataset.delete||btn.dataset.toggle));if(!p)return;
  if(btn.dataset.delete){if(!confirm('Hapus "'+p.title+'"? Tindakan ini tidak bisa dibatalkan.'))return;await A.deleteProject(p.id);notify('Proyek dihapus.')}
  else{await A.saveProject({...p,status:p.status==='published'?'draft':'published'});notify('Status proyek diperbarui.')}await refresh()
 }catch(err){notify(err.message,true)}}
});
$('admin-content').addEventListener('change',async e=>{
 const input=e.target;if(input.name!=='logoFile'&&input.name!=='logoUrl')return;
 const row=input.closest('[data-record="business"]');if(!row)return;
 try{
  if(input.name==='logoFile'){const file=input.files[0];const image=await readLogo(file);if(image&&input.files[0]===file){row.querySelector('[name="logoUrl"]').value='';setLogoPreview(row,image)}}
  else{const url=input.value.trim();if(url&&!U(url,true))throw Error('URL logo tidak valid.');row.querySelector('[name="logoFile"]').value='';setLogoPreview(row,url||row.dataset.logo)}
 }catch(error){if(input.name==='logoFile')input.value='';notify(error.message,true)}
});
$('admin-content').addEventListener('submit',async e=>{
 const f=e.target;if(!['profile-form','journey-form','business-form','contact-form','music-form'].includes(f.id))return;e.preventDefault();
 const btn=f.querySelector('button[type=submit]');btn.disabled=true;
 try{
  let p={...data.profile};
  if(f.id==='profile-form'){const v=getForm(f);v.photo=await readImage(v.photoFile)||v.photo||keepPhoto;delete v.photoFile;if(!U(v.photo,true))throw Error('URL foto profil tidak valid');Object.assign(p,v)}
  if(f.id==='contact-form'){const v=getForm(f);for(const key of ['instagram','linkedin','github','cv'])if(v[key]&&!U(v[key]))throw Error('URL '+key+' tidak valid.');Object.assign(p,v)}
  if(f.id==='journey-form'){p.journey=[...f.querySelectorAll('[data-record]')].map(row=>Object.fromEntries([...row.querySelectorAll('input,textarea')].map(el=>[el.name,el.value]))).filter(r=>r.title.trim())}
  if(f.id==='business-form'){p.businesses=(await Promise.all([...f.querySelectorAll('[data-record="business"]')].map(collectBusiness))).filter(r=>r.name.trim());p.skills=String(getForm(f).skills).split(',').map(s=>s.trim()).filter(Boolean)}
  if(f.id==='music-form'){const tracks=[...f.querySelectorAll('[data-record="track"]')].map(row=>Object.fromEntries([...row.querySelectorAll('input')].map(el=>[el.name,el.value.trim()]))).filter(t=>t.title||t.source);for(const t of tracks){if(!t.title||!U(t.source))throw Error('Setiap lagu harus memiliki judul dan path atau URL audio yang valid.')}p.playlist=tracks}
  await A.saveProfile(p);await refresh();notify('Perubahan disimpan.');
 }catch(err){notify(err.message,true)}finally{btn.disabled=false}
});
start();
})();
