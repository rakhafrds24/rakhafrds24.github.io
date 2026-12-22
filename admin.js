(function(){
const A=PortfolioAPI,E=A.escape,U=A.safeUrl,$=id=>document.getElementById(id);
let data,tab='overview',editId=null,imageData='',keepPhoto='',messageTimer;
const labels={overview:'Overview',projects:'Projects',profile:'Profile & About',journey:'Journey',business:'Business & Skills',contact:'Contact & CV'};
function notify(s,error=false){const el=$('notification');el.textContent=s;el.className='notification'+(error?' error':'');el.hidden=false;clearTimeout(messageTimer);messageTimer=setTimeout(()=>el.hidden=true,8500)}
const field=(name,label,value,type='text',hint='')=>'<label>'+E(label)+'<input type="'+E(type)+'" name="'+E(name)+'" value="'+E(value||'')+'" '+(type==='url'?'placeholder="https://..."':'')+'>'+(hint?'<small>'+E(hint)+'</small>':'')+'</label>';
const area=(name,label,value)=>'<label>'+E(label)+'<textarea rows="3" name="'+E(name)+'">'+E(value||'')+'</textarea></label>';
const saveBtn='<button class="btn btn-lime" type="submit">Save changes</button>';
function table(projects){
 if(!projects.length)return '<p class="empty-text">No projects yet. Add your first project.</p>';
 return '<div class="table-scroll"><table class="admin-table"><thead><tr><th>Project</th><th>Category</th><th>Status</th><th>Order</th><th>Actions</th></tr></thead><tbody>'+projects.slice().sort((a,b)=>(a.order||0)-(b.order||0)).map(p=>'<tr><td class="project-name">'+E(p.title)+'</td><td>'+E(p.category)+'</td><td><span class="status-'+(p.status==='published'?'published':'draft')+'">'+(p.status==='published'?'Published':'Draft')+'</span></td><td>'+E(p.order)+'</td><td><div class="row-buttons"><button class="mini-btn" data-edit="'+E(p.id)+'">Edit</button><button class="mini-btn" data-toggle="'+E(p.id)+'">'+(p.status==='published'?'Unpublish':'Publish')+'</button><button class="mini-btn danger" data-delete="'+E(p.id)+'">Delete</button></div></td></tr>').join('')+'</tbody></table></div>';
}
function recordJourney(j={}){return '<div class="record" data-record="journey"><div class="record-head"><strong>Experience or education</strong><button type="button" class="mini-btn danger" data-remove>Remove</button></div><div class="field-grid">'+field('title','Title',j.title)+field('organization','Organization',j.organization)+field('date','Period',j.date)+field('label','Type',j.label)+'</div>'+area('detail','Description',j.detail)+'</div>'}
function recordBusiness(b={}){return '<div class="record" data-record="business"><div class="record-head"><strong>Business</strong><button type="button" class="mini-btn danger" data-remove>Remove</button></div><div class="field-grid">'+field('name','Name',b.name)+field('symbol','Short initials',b.symbol)+field('detail','Description',b.detail)+field('link','Website or social URL',b.link,'url')+'</div></div>'}
function render(){
 const p=data.profile,projects=data.projects;
 $('page-title').textContent=labels[tab]+'.';
 document.querySelectorAll('.side-nav button').forEach(b=>b.classList.toggle('selected',b.dataset.tab===tab));
 if(tab==='overview'){
 const published=projects.filter(p=>p.status==='published').length;
 $('admin-content').innerHTML='<div class="stats-admin"><div class="stat"><span>Total projects</span><strong>'+projects.length+'</strong></div><div class="stat"><span>Published</span><strong>'+published+'</strong></div><div class="stat"><span>Drafts</span><strong>'+(projects.length-published)+'</strong></div></div><section class="admin-card"><div class="card-head"><h2>Recent projects</h2><button class="mini-btn" data-tab="projects">Manage all</button></div>'+table(projects.slice(0,5))+'</section><section class="admin-card"><h2>Portfolio content</h2><p>Manage your public profile, experience, business, and contact links from the sidebar.</p><div class="actions"><button class="btn btn-outline" data-tab="profile">Edit profile</button><button class="btn btn-outline" id="export-data">Export published data.js</button>'+(!A.live?'<button class="btn btn-outline" id="reset-data">Reset preview</button>':'')+'</div><p><small>Export includes the public profile and published projects only. Replace data.js in your GitHub Pages repository to publish changes without a backend.</small></p></section>';
 }else if(tab==='projects')$('admin-content').innerHTML='<section class="admin-card"><div class="card-head"><h2>All projects</h2><button class="mini-btn" id="new-project">+ Add project</button></div>'+table(projects)+'</section>';
 else if(tab==='profile'){$('admin-content').innerHTML='<section class="admin-card"><h2>Profile &amp; introduction</h2><form id="profile-form">'+field('name','Full name',p.name)+field('role','Role / tagline',p.role)+area('bio','Hero introduction',p.bio)+area('about','About me',p.about)+area('extra','Additional bio',p.extra)+field('interests','Interests (comma-separated)',p.interests)+field('photo','Photo URL (optional)',p.photo.startsWith('http')?p.photo:'','url')+'<label>Or choose a profile photo<input name="photoFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><small>PNG, JPG, WebP or GIF, up to 800 KB.</small></label><div class="image-preview"><img alt="Profile preview" src="'+E(U(p.photo,true)||'assets/raka.webp')+'"></div>'+saveBtn+'</form></section>';keepPhoto=p.photo;}
 else if(tab==='journey')$('admin-content').innerHTML='<section class="admin-card"><h2>Experience &amp; education</h2><form id="journey-form"><div id="journey-records" class="record-group">'+(p.journey||[]).map(recordJourney).join('')+'</div><div class="actions"><button type="button" class="btn btn-outline" id="add-journey">+ Add entry</button>'+saveBtn+'</div></form></section>';
 else if(tab==='business')$('admin-content').innerHTML='<section class="admin-card"><h2>Businesses &amp; skills</h2><form id="business-form"><div id="business-records" class="record-group">'+(p.businesses||[]).map(recordBusiness).join('')+'</div><button type="button" id="add-business" class="btn btn-outline">+ Add business</button>'+area('skills','Skills (comma-separated)',(p.skills||[]).join(', '))+saveBtn+'</form></section>';
 else if(tab==='contact')$('admin-content').innerHTML='<section class="admin-card"><h2>Social links &amp; résumé</h2><form id="contact-form">'+field('email','Email',p.email,'email')+field('instagram','Instagram URL',p.instagram,'url')+field('linkedin','LinkedIn URL',p.linkedin,'url')+field('github','GitHub URL',p.github,'url')+field('cv','CV PDF URL',p.cv,'url','Leave blank to use the printable portfolio résumé summary.')+saveBtn+'</form></section>';
}
function getForm(el){return Object.fromEntries(new FormData(el).entries())}
function readImage(file){return new Promise((resolve,reject)=>{if(!file||!file.size)return resolve('');if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type))return reject(Error('Choose a PNG, JPG, WebP or GIF image.'));if(file.size>800*1024)return reject(Error('Choose an image under 800 KB.'));const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('Could not read image'));r.readAsDataURL(file)})}
function safeProjectFields(v){for(const key of ['image','demo','github'])if(v[key]&&!U(v[key],key==='image'))throw Error('Invalid '+key+' URL. Use http or https.')}
function openProject(p){
 editId=p?.id||null;imageData=p?.image||'';$('modal-error').textContent='';$('modal-title').textContent=p?'Edit project.':'Add project.';
 const f=$('project-form');f.reset();
 const defaults={title:'',category:'Web App',description:'',details:'',stack:'',stage:'Personal project',year:'2026',image:'',demo:'',github:'',status:'published',order:Math.max(0,...data.projects.map(p=>Number(p.order)||0))+1};
 const v={...defaults,...p};for(const [k,val]of Object.entries(v))if(f.elements[k]&&k!=='image')f.elements[k].value=val??'';
 f.elements.image.value=String(imageData).startsWith('http')?imageData:'';
 const preview=$('image-preview');preview.hidden=!U(imageData,true);preview.innerHTML=preview.hidden?'':'<img alt="Thumbnail preview" src="'+E(U(imageData,true))+'">';
 $('edit-dialog').showModal();
}
async function refresh(){data=await A.getData(true);render()}
async function start(){if(A.live&&!A.isSignedIn()){$('login-screen').hidden=false;return}
 $('login-screen').hidden=true;$('admin-app').hidden=false;
 $('mode-label').textContent=A.live?'Live backend connected':'Local preview mode';
 $('mode-banner').innerHTML=A.live?'<strong>Live mode.</strong> Published changes appear on your portfolio for all visitors.':'<strong>Preview mode.</strong> Changes are saved only in this browser. Export published data.js for GitHub Pages, or configure Supabase for secure online login and shared live updates.';
 $('logout').hidden=!A.live;
 try{await refresh()}catch(e){notify(e.message,true);if(A.live){A.logout();$('admin-app').hidden=true;$('login-screen').hidden=false;$('login-error').textContent=e.message}}
}
$('login-form').addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,v=getForm(f),btn=f.querySelector('button');btn.disabled=true;$('login-error').textContent='';try{await A.login(v.email,v.password);f.reset();await start()}catch(err){$('login-error').textContent=err.message}finally{btn.disabled=false}});
$('logout').addEventListener('click',()=>{A.logout();$('admin-app').hidden=true;start()});
$('add-project').addEventListener('click',()=>openProject());
$('cancel-project').addEventListener('click',()=>$('edit-dialog').close());
$('edit-dialog').addEventListener('click',e=>{if(e.target===$('edit-dialog'))$('edit-dialog').close()});
$('project-form').elements.imageFile.addEventListener('change',async e=>{try{const image=await readImage(e.target.files[0]);if(image){imageData=image;$('project-form').elements.image.value='';$('image-preview').innerHTML='<img alt="Thumbnail preview" src="'+E(image)+'">';$('image-preview').hidden=false}}catch(err){$('modal-error').textContent=err.message}});
$('project-form').addEventListener('submit',async e=>{
 e.preventDefault();const form=e.currentTarget;const v=getForm(form),btn=form.querySelector('button[type=submit]');btn.disabled=true;
 try{
  const original=data.projects.find(p=>p.id===editId);const uploaded=await readImage(v.imageFile);delete v.imageFile;
  v.image=uploaded||v.image||(imageData.startsWith('data:')?imageData:'');v.order=Number(v.order)||0;safeProjectFields(v);
  v.title=v.title.trim();v.category=v.category.trim();if(!v.title||!v.category||!v.description.trim())throw Error('Fill in the project name, category and description.');
  const id=editId||(globalThis.crypto?.randomUUID?.()||'project-'+Date.now()+'-'+Math.random().toString(36).slice(2));
  await A.saveProject({...v,id,theme:original?.theme||'generic'});$('edit-dialog').close();tab='projects';await refresh();notify('Project saved.');
 }catch(err){$('modal-error').textContent=err.message}finally{btn.disabled=false}
});
document.getElementById('admin-app').addEventListener('click',async e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.tab){tab=btn.dataset.tab;render();return}
 if(btn.id==='new-project'){openProject();return}
 if(btn.dataset.edit){openProject(data.projects.find(p=>p.id===btn.dataset.edit));return}
 if(btn.dataset.remove!==undefined){btn.closest('.record').remove();return}
 if(btn.id==='add-journey'){$('journey-records').insertAdjacentHTML('beforeend',recordJourney());return}
 if(btn.id==='add-business'){$('business-records').insertAdjacentHTML('beforeend',recordBusiness());return}
 if(btn.id==='export-data'){const publicData={profile:data.profile,projects:data.projects.filter(p=>p.status==='published')};const blob=new Blob(['window.DEFAULT_PORTFOLIO = '+JSON.stringify(publicData,null,2)+';\n'],{type:'text/javascript'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='data.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Published data exported.');return}
 if(btn.id==='reset-data'){if(confirm('Reset local preview changes to original content?')){A.resetLocal();await refresh();notify('Preview reset.')}return}
 if(btn.dataset.delete||btn.dataset.toggle){try{const p=data.projects.find(p=>p.id===(btn.dataset.delete||btn.dataset.toggle));if(!p)return;
  if(btn.dataset.delete){if(!confirm('Delete "'+p.title+'"? This cannot be undone.'))return;await A.deleteProject(p.id);notify('Project deleted.')}
  else{await A.saveProject({...p,status:p.status==='published'?'draft':'published'});notify('Project status updated.')}await refresh()
 }catch(err){notify(err.message,true)}}
});
$('admin-content').addEventListener('submit',async e=>{
 const f=e.target;if(!['profile-form','journey-form','business-form','contact-form'].includes(f.id))return;e.preventDefault();
 const btn=f.querySelector('button[type=submit]');btn.disabled=true;
 try{
  let p={...data.profile};
  if(f.id==='profile-form'){const v=getForm(f);v.photo=await readImage(v.photoFile)||v.photo||keepPhoto;delete v.photoFile;if(!U(v.photo,true))throw Error('Invalid profile photo URL');Object.assign(p,v)}
  if(f.id==='contact-form'){const v=getForm(f);for(const key of ['instagram','linkedin','github','cv'])if(v[key]&&!U(v[key]))throw Error('Invalid '+key+' URL.');Object.assign(p,v)}
  if(f.id==='journey-form'){p.journey=[...f.querySelectorAll('[data-record]')].map(row=>Object.fromEntries([...row.querySelectorAll('input,textarea')].map(el=>[el.name,el.value]))).filter(r=>r.title.trim())}
  if(f.id==='business-form'){p.businesses=[...f.querySelectorAll('[data-record]')].map(row=>Object.fromEntries([...row.querySelectorAll('input')].map(el=>[el.name,el.value]))).filter(r=>r.name.trim());p.skills=String(getForm(f).skills).split(',').map(s=>s.trim()).filter(Boolean)}
  await A.saveProfile(p);await refresh();notify('Changes saved.');
 }catch(err){notify(err.message,true)}finally{btn.disabled=false}
});
start();
})();
