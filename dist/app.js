const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const deadline = Date.parse('2026-12-21T00:00:00+05:30');
const eventEnd = Date.parse('2027-01-15T21:00:00+05:30');
const formURL = ''; // Set to the verified registration form URL when available.
const modal = $('dialog');
function updateClock() {
  const now = Date.now();
  const remaining = Math.ceil((deadline - now)/1000);
  if (remaining <= 0) {
    $('.digits').hidden = true;
    $('.deadline h2').textContent = now >= eventEnd ? 'TES Fest 2027 has ended' : 'Registration closed';
    $('.deadline p').textContent = now >= eventEnd ? 'Thank you for joining The Enigma Society.' : '15 Jan 2027, 4:00 PM IST · Academia Hall';
    $$('.register').forEach(button => {
      button.firstChild.textContent = 'Contact us ';
    });
    $('#reg-title').textContent = 'Registration closed';
    $('#instructions').textContent = 'Registration for TES Fest 2027 ended on 20 December 2026. Contact The Enigma Society with any questions.';
    $('#limit').hidden = true;
    $('#email').href = 'mailto:fest@enigmasociety.dev?subject=TES%20Fest%202027';
    return;
  }
  const values = [Math.floor(remaining/86400), Math.floor(remaining/3600)%24, Math.floor(remaining/60)%60, remaining%60];
  $$('.digits b').forEach((node,i) => {
    const next = String(values[i]).padStart(2,'0');
    if(node.textContent === next) return;
    node.textContent = next;
    node.classList.add('tick');
    node.onanimationend = () => node.classList.remove('tick');
  });
  setTimeout(updateClock, 1000 - now%1000);
}
updateClock();
$$('.register').forEach(btn => btn.onclick = () => {
  setMenu(false);
  if(formURL && Date.now() < deadline) location.assign(formURL);
  else modal.showModal();
});
$('.close').onclick = () => modal.close();
modal.onclick = e => {
  const b = modal.getBoundingClientRect();
  if(e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) modal.close();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#contact').textContent);
    $('#copy').textContent = 'Email address copied';
  } catch {
    const r = document.createRange();
    r.selectNodeContents($('#contact'));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    $('#copy').textContent = 'Select and copy the address below';
  }
};
const nav = $('#links'), menu = $('#menu');
function setMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e => {if(!menu.contains(e.target)) setMenu(false)});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && nav.classList.contains('open')){setMenu(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setMenu(false)});
$$('summary').forEach(el=>el.insertAdjacentHTML('beforeend','<svg aria-hidden="true"><use href="#plus"/></svg>'));

// Parametric line art opens out from the point where you enter a track.
$$('.drawing,.emblem').forEach(box=>{
  const kind=Number(box.dataset.shape), lines=[];
  for(let i=0;i<36;i++){
    const t=i/35;
    let path;
    if(kind===0) path='<rect x="-55" y="-55" width="110" height="110" rx="8" transform="translate('+(t*86-43)+' '+(22-t*44)+') rotate('+(t*90-30)+')"/>';
    else if(kind===1) path='<ellipse rx="48" ry="81" transform="rotate('+(i*5)+') translate(23 0)"/>';
    else if(kind===2) path='<ellipse rx="90" ry="39" transform="rotate(-26) translate(0 '+(t*100-50)+') scale('+(1-.26*Math.sin(Math.PI*t))+')"/>';
    else path='<ellipse rx="25" ry="98" transform="rotate('+(i*5)+')"/>';
    lines.push('<g style="--twist:'+(t*68-34)+'deg">'+path+'</g>');
  }
  box.innerHTML='<svg viewBox="'+(isNaN(kind)?'-105 -105 210 210':'-160 -116 320 232')+'">'+lines.join('')+'</svg>';
});
$$('.track').forEach(track=>{
  track.onpointerenter=e=>{
    const r=track.getBoundingClientRect();
    track.style.setProperty('--x',e.clientX-r.left+'px');
    track.style.setProperty('--y',e.clientY-r.top+'px');
  };
  track.onclick=()=>$(track.hash).open=true;
});
if(/^#slot[012]$/.test(location.hash)) $(location.hash).open=true;

const canvas=$('#stars'),ctx=canvas.getContext('2d'), hero=$('.hero'),figure=$('.sculpture');
const control=$('#motion'),motionPref=matchMedia('(prefers-reduced-motion: reduce)');
let paused=motionPref.matches, visible=true, frame, w,h,seed=97,elapsed=0,last=0;
let px=0,py=0,tx=0,ty=0;
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
const stars=Array.from({length:1000},()=>[random(),random(),random()**4+.28,random()*6.28]);
function paint(t){
  ctx.clearRect(0,0,w,h);
  const small=w<761;
  ctx.fillStyle='#fff';
  for(let i=0;i<Math.min(1000,w*h/1100);i++){
    const [x,y,r,p]=stars[i];
    const xx=x*w+Math.sin(t*.4+p)*13+px*8,yy=y*h+Math.cos(p+t*.32)*16+py*9;
    ctx.globalAlpha=(small?y<.5:x<.47) ? .22 : .52+.34*Math.cos(t+p);
    ctx.fillRect(xx,yy,r,r);
    if(r>1.23){ctx.fillRect(xx-3,yy,7,.7);ctx.fillRect(xx,yy-3,.7,7)}
  }
  // Project parallel ribbons of particles, with a low valley under the buttons.
  const step=Math.max(5,w/288), rows=small?34:52;
  for(let j=0;j<rows;j++){
    const v=j/rows;
    ctx.globalAlpha=(.12+.55*(1-v))*(.78+.18*Math.sin(v*60+t));
    for(let x=-4;x<w+6;x+=step){
      const u=x/w;
      const phase=t*.52+v*1.4;
      const y=small ? .82-.11*Math.cos(6*u+phase)+v*.17 :
        .865+.082*Math.sin(6*u-.1+t*.35+v*1.8)-.51*u*u+.048*Math.cos(9*u+phase)+v*(.33+.14*Math.sin(6*u+phase));
      const pos=h*y+py*9;
      if(pos>h) continue;
      const size=.65+(1-v)*1.05;
      ctx.fillRect(x+Math.sin(t+v*5)*4,pos,size,size);
    }
  }
}
function resize(){
  w=hero.clientWidth;h=hero.clientHeight;
  const dpr=Math.min(devicePixelRatio,2);
  canvas.width=w*dpr;canvas.height=h*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);paint(elapsed);
}
new ResizeObserver(resize).observe(hero);
hero.onpointermove=e=>{
  if(e.pointerType==='touch'||paused)return;
  tx=2*e.clientX/w-1;ty=2*(e.clientY-hero.getBoundingClientRect().top)/h-1;
};
hero.onpointerleave=()=>{tx=ty=0};
function loop(t){
  if(t-last>=32){
    elapsed+=Math.min(t-last,80)/1000;last=t;
    px+=(tx-px)*.12;py+=(ty-py)*.12;
    figure.style.setProperty('--dx',px*17+'px');
    figure.style.setProperty('--dy',py*17+'px');
    figure.style.setProperty('--tilt',px*6+'deg');
    paint(elapsed);
  }
  frame=requestAnimationFrame(loop);
}
const spreads=$$('.unfold'), links=$$('nav a');
function setScroll(){
  let active;
  links.forEach(link=>{if($(link.hash).getBoundingClientRect().top<innerHeight*.4)active=link});
  for(const a of links){
    if(a===active)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
  for(const section of spreads){
    const r=section.getBoundingClientRect();
    const progress=paused?1:Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.34)));
    const margin=Math.pow(1-progress,3);
    section.style.setProperty('--crop',margin*48+'%');
    section.style.setProperty('--curve',margin*120+'px');
    section.style.setProperty('--turn',(paused?0:r.top*.27)+'deg');
  }
}
let queued=false;
function scrollFrame(){
  if(queued)return;
  queued=true;requestAnimationFrame(()=>{queued=false;setScroll()});
}
addEventListener('scroll',scrollFrame,{passive:true});
addEventListener('resize',scrollFrame);
new ResizeObserver(scrollFrame).observe(document.body);
function syncMotion(){
  document.body.classList.toggle('paused',paused);
  hero.classList.toggle('offscreen',!visible);
  control.title=paused?'Play animation':'Pause animation';
  control.setAttribute('aria-label',control.title);
  control.innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M6 4v16l13-8Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14m8-14v14"/></svg>';
  cancelAnimationFrame(frame);
  if(!paused && visible)frame=requestAnimationFrame(loop);
  setScroll();
}
control.onclick=()=>{paused=!paused;syncMotion()};
motionPref.onchange=e=>{paused=e.matches;syncMotion()};
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncMotion()}).observe(hero);
resize();syncMotion();
