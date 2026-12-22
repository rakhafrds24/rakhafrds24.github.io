(function(){
const cfg=window.PORTFOLIO_CONFIG||{};
const live=Boolean(cfg.supabaseUrl&&cfg.supabaseKey);
const root=String(cfg.supabaseUrl||'').replace(/\/$/,'');
const storageKey='raka-portfolio-preview-v1';
let session=null;
try{session=JSON.parse(sessionStorage.getItem('raka-portfolio-session')||'null');}catch{}
const clone=x=>JSON.parse(JSON.stringify(x));
function localData(){try{return JSON.parse(localStorage.getItem(storageKey))||clone(DEFAULT_PORTFOLIO)}catch{return clone(DEFAULT_PORTFOLIO)}}
function saveLocal(data){localStorage.setItem(storageKey,JSON.stringify(data))}
async function request(path,{method='GET',body,admin=false,headers={}}={}){
 const h={apikey:cfg.supabaseKey,'Content-Type':'application/json',...headers};
 if(admin){if(!session?.access_token||Date.now()>session.expires_at*1000)throw Error('Session expired. Please sign in again.');h.Authorization='Bearer '+session.access_token}
 else if(String(cfg.supabaseKey).startsWith('ey'))h.Authorization='Bearer '+cfg.supabaseKey;
 const res=await fetch(root+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body)});
 const raw=await res.text();let data;try{data=JSON.parse(raw)}catch{data=raw}
 if(!res.ok)throw Error(data?.message||data?.msg||data?.error_description||'Request failed ('+res.status+')');return data;
}
async function getData(admin=false){
 if(!live){const d=localData();return admin?d:{profile:d.profile,projects:d.projects.filter(p=>p.status==='published')}}
 const [profiles,projects]=await Promise.all([request('/rest/v1/portfolio_profile?id=eq.1&select=content',{admin}),request('/rest/v1/portfolio_projects?select=*&order=sort_order.asc'+(admin?'':'&published=eq.true'),{admin})]);
 return {profile:profiles[0]?.content||clone(DEFAULT_PORTFOLIO.profile),projects:projects.map(r=>({...r.content,id:r.id,status:r.published?'published':'draft',order:r.sort_order}))};
}
async function login(email,password){
 const s=await request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});session=s;
 if(!session.expires_at)session.expires_at=Math.floor(Date.now()/1000)+(s.expires_in||3600);
 try{const rows=await request('/rest/v1/portfolio_admins?select=user_id&user_id=eq.'+encodeURIComponent(s.user.id),{admin:true});if(!rows.length)throw Error('This account is not a portfolio administrator.');sessionStorage.setItem('raka-portfolio-session',JSON.stringify(session));return s.user}catch(e){logout();throw e}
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
window.PortfolioAPI={live,getData,login,logout,isSignedIn,saveProfile,saveProject,deleteProject,safeUrl,escape,resetLocal:()=>localStorage.removeItem(storageKey)};
})();
