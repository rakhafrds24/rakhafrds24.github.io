(function(){
'use strict';
const $=id=>document.getElementById(id),A=PortfolioAPI,E=A.escape,U=A.safeUrl;
const audio=$('music-audio'),play=$('play-music'),prev=$('prev-track'),next=$('next-track'),seek=$('music-seek'),volume=$('music-volume');
let tracks=[],current=0,initialized=false,musicVisible=false;
let autoPending=true, autoGeneration=0;
function fmt(n){n=Number.isFinite(n)?Math.max(0,Math.floor(n)):0;return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function dockUI(){const dock=$('mini-music');dock.hidden=audio.paused||audio.ended||musicVisible||!tracks.length;$('mini-track').textContent=tracks[current]?.title||'Musik'}
function buttonUI(){
 const on=!audio.paused&&!audio.ended&&tracks.length>0;
 play.textContent=on?'Ⅱ':'▶';play.setAttribute('aria-label',on?'Jeda musik':'Putar musik');
 $('music-state').textContent=on?'Sedang diputar':tracks.length?'Siap diputar':'Playlist kosong';
 $('music-state').classList.toggle('playing',on);$('record-art').classList.toggle('playing',on);$('wave-bars').classList.toggle('playing',on);
 document.querySelectorAll('.playlist-track').forEach((el,i)=>{el.classList.toggle('selected',i===current);el.setAttribute('aria-pressed',String(i===current));el.querySelector('.track-indicator').textContent=i===current&&on?'Ⅱ':'▶'});dockUI();
}
function renderPlaylist(){
 $('playlist').innerHTML=tracks.map((t,i)=>'<button class="playlist-track'+(i===current?' selected':'')+'" type="button" data-track="'+i+'" aria-pressed="'+(i===current)+'"><span class="track-number">'+String(i+1).padStart(2,'0')+'</span><span class="track-details"><strong>'+E(t.title)+'</strong><small>'+E(t.artist||'Musik')+'</small></span><span class="track-indicator" aria-hidden="true">▶</span></button>').join('');
 [play,prev,next,seek].forEach(b=>b.disabled=!tracks.length);
 buttonUI()
}
async function startAudio(){if(!tracks.length)return;try{await audio.play();$('music-message').textContent='Musik akan terus diputar saat kamu menggulir halaman.'}catch(e){$('music-message').textContent='Musik belum dapat diputar. Coba lagi atau pilih lagu lain.';buttonUI()}}
// Try playback on arrival; browsers may require one real visitor interaction.
function removeAutoListener(){document.removeEventListener('click',unlockPlayback,true)}
function stopAuto(){autoPending=false;removeAutoListener()}
function unlockPlayback(event){
 if(!autoPending)return;
 stopAuto();
 // Keep the existing manual player controls in charge of their own actions.
 if(event.target?.closest?.('#play-music, #mini-pause, .playlist-track'))return;
 if(tracks.length&&audio.paused)startAudio();
}
async function tryAuto(){
 const generation=++autoGeneration;
 removeAutoListener();
 if(!autoPending||!tracks.length)return;
 try{
  await audio.play();
  if(generation===autoGeneration){
   stopAuto();
   $('music-message').textContent='Musik akan terus diputar saat kamu menggulir halaman.';
  }
 }catch(error){
  if(generation!==autoGeneration||!autoPending)return;
  if(error.name==='NotAllowedError'){
   $('music-message').textContent='Ketuk halaman atau tombol putar untuk memulai musik.';
   document.addEventListener('click',unlockPlayback,true);
  }else if(error.name!=='AbortError'){
   $('music-message').textContent='Musik belum dapat diputar. Silakan pilih lagu.';
  }
  buttonUI();
 }
}
function choose(i,autoplay=false){
 if(!tracks.length)return;current=(i+tracks.length)%tracks.length;
 const t=tracks[current];audio.pause();audio.src=t.source;audio.load();
 $('track-title').textContent=t.title;$('track-artist').textContent=t.artist||'Musik';
 $('current-time').textContent='0:00';$('duration-time').textContent='0:00';seek.value=0;
 $('music-message').textContent='Tekan putar untuk mulai mendengarkan.';renderPlaylist();
 if(autoplay)startAudio()
}
function initialize(list){
 const valid=(Array.isArray(list)?list:[]).filter(t=>t&&t.title&&U(t.source)).map(t=>({...t,source:U(t.source)}));
 // Avoid restarting a song if the same data is delivered again.
 if(initialized&&JSON.stringify(valid)===JSON.stringify(tracks))return;
 const wasPlaying=initialized&&!audio.paused;initialized=true;
 audio.pause();tracks=valid;current=0;
 if(tracks.length){choose(0,false);if(autoPending)tryAuto();else if(wasPlaying)startAudio()}
 else{$('track-title').textContent='Belum ada lagu';$('track-artist').textContent='Tambahkan lagu di dashboard admin.';$('music-message').textContent='Playlist kosong.';audio.removeAttribute('src');audio.load();renderPlaylist()}
}
audio.volume=Number(volume.value);
$('mini-pause').addEventListener('click',()=>{stopAuto();audio.pause()});
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{musicVisible=entries[0].isIntersecting;dockUI()},{threshold:.2}).observe(document.querySelector('.music-card'));
play.addEventListener('click',()=>{stopAuto();if(audio.paused)startAudio();else audio.pause()});
prev.addEventListener('click',()=>choose(current-1,!audio.paused));next.addEventListener('click',()=>choose(current+1,!audio.paused));
$('playlist').addEventListener('click',e=>{const b=e.target.closest('button[data-track]');if(!b)return;const i=Number(b.dataset.track);if(i===current){if(audio.paused)startAudio();else audio.pause()}else choose(i,true)});
audio.addEventListener('play',()=>{stopAuto();buttonUI()});audio.addEventListener('pause',buttonUI);
audio.addEventListener('ended',()=>choose(current+1,true));
audio.addEventListener('loadedmetadata',()=>{$('duration-time').textContent=fmt(audio.duration)});
audio.addEventListener('timeupdate',()=>{$('current-time').textContent=fmt(audio.currentTime);if(audio.duration&&Number.isFinite(audio.duration))seek.value=100*audio.currentTime/audio.duration});
audio.addEventListener('error',()=>{$('music-message').textContent='Audio tidak tersedia. Periksa tautan atau pilih lagu lain.';buttonUI()});
seek.addEventListener('input',()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(seek.value)*audio.duration/100});
volume.addEventListener('input',()=>audio.volume=Number(volume.value));
window.addEventListener('portfolio-music-ready',()=>initialize(window.PORTFOLIO_MUSIC));
initialize(window.PORTFOLIO_MUSIC||DEFAULT_PORTFOLIO.profile.playlist||[]);
// Lime Flight — an original bird-and-skyline obstacle game.
const canvas=$('flight-canvas'),start=$('game-start'),scoreEl=$('game-score'),levelEl=$('flight-level'),bestEl=$('game-best'),message=$('game-message'),
overlay=$('flight-overlay'),overlayTitle=$('flight-overlay-title'),overlayCopy=$('flight-overlay-copy'),overlayStart=$('flight-overlay-start');
const ctx=canvas.getContext('2d');
if(!ctx){start.disabled=true;overlayStart.disabled=true;message.textContent='Browser ini tidak mendukung permainan.';return}
const W=480,H=340,GROUND=310,BX=112,R=12;
let state='ready',score=0,best=0,level=1,frame=null,last=0,time=0,scroll=0,newRecord=false,bird={y:160,v:0},hazards=[];
try{best=Math.max(0,Number(localStorage.getItem('raka-flight-best-v1'))||0)}catch{}
bestEl.textContent=best;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
function rounded(x,y,w,h,r,fill,stroke){if(w<=0||h<=0)return;r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.8;ctx.stroke()}}
function ellipse(x,y,rx,ry,fill,stroke){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke()}}
function cloud(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(-20,7,23,11,'#fffdf5');ellipse(0,0,19,17,'#fffdf5');ellipse(20,5,22,13,'#fffdf5');rounded(-35,8,72,12,6,'#fffdf5');ctx.restore()}
function backdrop(){
 ctx.fillStyle='#e5ead1';ctx.fillRect(0,0,W,H);
 ellipse(389,65,37,37,'#f6d865');
 for(let i=0;i<5;i++){const x=((70+i*132-scroll*.12)%620+620)%620-65;cloud(x,41+(i%3)*50,.9)}
 // Subtle skyline silhouettes; not obstacles.
 for(let i=0;i<12;i++){const x=((i*49-scroll*.24)%588+588)%588-48;const height=37+(i*37%91);rounded(x,GROUND-height,42,height,3,'#b9c6a8');if(i%3===0)rounded(x+11,GROUND-height-12,7,12,2,'#b9c6a8');for(let row=0;row<3;row++){const y=GROUND-height+14+row*15;if(y<GROUND-12){ctx.fillStyle='#dde4cf';ctx.fillRect(x+8,y,5,7);ctx.fillRect(x+25,y,5,7)}}}
}
function makeHazard(x){
 const gap=Math.max(112,144-Math.floor(score/4)*5);
 const center=clamp(68+gap/2+Math.random()*(GROUND-136-gap),gap/2+45,GROUND-gap/2-45);
 return {x,w:57,top:center-gap/2,bottom:center+gap/2,passed:false};
}
function drawHazard(h){
 // Hanging cloud bank and rooftop skyline are visually distinct from pipes.
 rounded(h.x,0,h.w,h.top,10,'#c0b4e3','#373449');
 rounded(h.x+6,6,h.w-12,Math.max(7,h.top-17),7,'#d5ccef');
 for(let i=0;i<3;i++){ellipse(h.x+10+i*18,h.top-3,9,6,'#c0b4e3');}
 ctx.beginPath();ctx.moveTo(h.x+h.w*.5,0);ctx.lineTo(h.x+h.w*.5,14);ctx.strokeStyle='#373449';ctx.lineWidth=1;ctx.stroke();
 rounded(h.x,h.bottom,h.w,GROUND-h.bottom,5,'#8ca689','#304235');
 rounded(h.x-3,h.bottom,h.w+6,9,3,'#4d684f','#304235');
 for(let y=h.bottom+21;y<GROUND-11;y+=18){rounded(h.x+10,y,9,10,2,'#e9edd8');rounded(h.x+33,y,9,10,2,'#e9edd8')}
}
function drawBird(){
 const angle=clamp(bird.v/750,-.38,.55);ctx.save();ctx.translate(BX,bird.y);ctx.rotate(angle);
 // Original rounded lime finch with cream wing and rust-orange beak.
 ctx.beginPath();ctx.moveTo(-11,1);ctx.lineTo(-28,-8);ctx.lineTo(-22,8);ctx.closePath();ctx.fillStyle='#8fbc39';ctx.fill();ctx.strokeStyle='#272820';ctx.lineWidth=1.6;ctx.stroke();
 ellipse(0,0,16,13,'#d5fa33','#252821');ellipse(10,4,9,8,'#f4f6dc');ellipse(5+Math.sin(time*20)*1,5,10,5,'#a7d04c','#506c29');
 ellipse(8,-5,4.2,4.8,'#fffdf5');ellipse(9,-5,2,2.5,'#20251b');
 ctx.beginPath();ctx.moveTo(15,-3);ctx.lineTo(24,1);ctx.lineTo(15,4);ctx.closePath();ctx.fillStyle='#eeb252';ctx.fill();ctx.strokeStyle='#59402c';ctx.lineWidth=1;ctx.stroke();
 ctx.restore()
}
function draw(){
 backdrop();
 for(const h of hazards)drawHazard(h);
 ctx.fillStyle='#a8bd82';ctx.fillRect(0,GROUND,W,H-GROUND);
 ctx.strokeStyle='#343c2e';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(0,GROUND);ctx.lineTo(W,GROUND);ctx.stroke();
 ctx.fillStyle='#e6efbb';for(let i=0;i<14;i++){const x=((i*38-scroll*.7)%532+532)%532-18;ctx.fillRect(x,GROUND+12,13,3)}
 drawBird()
}
function overlap(h){
 // Conservative collision rectangles matching the visible blockers and bird body.
 const left=BX-R,right=BX+R,top=bird.y-R,bottom=bird.y+R;
 return right>h.x-3&&left<h.x+h.w+3&&(top<h.top+3||bottom>h.bottom);
}
function saveBest(){
 if(score<=best)return false;best=score;bestEl.textContent=best;try{localStorage.setItem('raka-flight-best-v1',String(best))}catch{}return true
}
function showOverlay(title,copy,button){overlayTitle.textContent=title;overlayCopy.textContent=copy;overlayStart.textContent=button;overlay.hidden=false}
function stopFrame(){if(frame!==null){cancelAnimationFrame(frame);frame=null}}
function finish(){
 if(state!=='running')return;state='over';stopFrame();const record=saveBest()||newRecord;start.textContent='Main lagi';
 message.textContent=(record?'Rekor baru! ':'Permainan selesai. ')+'Skor: '+score+'. Ketuk Mulai lagi untuk mencoba kembali.';
 showOverlay(record?'Rekor baru!':'Terbang lagi?', 'Skor '+score+' · Rekor '+best,'Main lagi');draw()
}
function step(dt){
 time+=dt;level=1+Math.floor(score/5);const speed=Math.min(205,126+(level-1)*12);scroll+=speed*dt;
 bird.v+=700*dt;bird.y+=bird.v*dt;
 for(const h of hazards){h.x-=speed*dt;if(overlap(h)){finish();return}if(!h.passed&&h.x+h.w<BX-R){h.passed=true;score++;scoreEl.textContent=score;levelEl.textContent=1+Math.floor(score/5);if(saveBest())newRecord=true}}
 if(bird.y-R<0||bird.y+R>GROUND){finish();return}
 hazards=hazards.filter(h=>h.x+h.w>-12);
 const lastHazard=hazards.at(-1);if(!lastHazard||lastHazard.x<W-190)hazards.push(makeHazard(lastHazard?lastHazard.x+190:W+16))
}
function tick(now){
 if(state!=='running')return;const dt=last?Math.min(.033,(now-last)/1000):0;last=now;
 if(dt>0)step(dt);if(state==='running'){draw();frame=requestAnimationFrame(tick)}
}
function begin(){
 stopFrame();score=0;level=1;time=0;scroll=0;last=0;newRecord=false;bird={y:GROUND*.51,v:-220};hazards=[makeHazard(W+15),makeHazard(W+205)];
 scoreEl.textContent='0';levelEl.textContent='1';state='running';overlay.hidden=true;start.textContent='Jeda';
 message.textContent='Klik / tap atau tekan Spasi untuk terbang.';canvas.focus({preventScroll:true});draw();frame=requestAnimationFrame(tick)
}
function pause(){
 if(state!=='running')return;state='paused';stopFrame();last=0;start.textContent='Lanjutkan';message.textContent='Permainan dijeda.';
 showOverlay('Jeda dulu', 'Lanjutkan ketika siap.', 'Lanjutkan')
}
function resume(){
 if(state!=='paused')return;state='running';last=0;overlay.hidden=true;start.textContent='Jeda';message.textContent='Klik / tap atau tekan Spasi untuk terbang.';canvas.focus({preventScroll:true});frame=requestAnimationFrame(tick)
}
function flap(){
 if(state==='ready'||state==='over'){begin();return}if(state==='paused'){resume();return}bird.v=-245
}
start.addEventListener('click',()=>{if(state==='running')pause();else if(state==='paused')resume();else begin()});
overlayStart.addEventListener('click',()=>{if(state==='paused')resume();else begin()});
canvas.addEventListener('pointerdown',e=>{if(e.button!==undefined&&e.button!==0)return;e.preventDefault();canvas.focus({preventScroll:true});flap()});
canvas.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();if(!e.repeat)flap()}else if(e.code==='Escape'){e.preventDefault();pause()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('pagehide',stopFrame);
hazards=[{x:360,w:57,top:85,bottom:225,passed:false}];bird.y=154;draw();
})();
