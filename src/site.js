{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,io=t=>t<.5?2*t*t:1-(2-2*t)**2/2;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,TOUCH=matchMedia('(hover:none)').matches;
let vw=innerWidth,vh=innerHeight,mob=vw<=900;
const WA='972584673711';

/* האתרים. open: תיקייה בתוך sites או כתובת מלאה */
const D=[
 {id:'momentum',n:'מומנטום',k:'חיילים משוחררים',c:'#14225f'},
 {id:'aluma',n:'אלומה',k:'פרגולות',c:'#0b0a0c',open:1},
 {id:'kivun',n:'כיוון',k:'לימודים ותארים',c:'#1d63c9',url:'https://kivunil.com'},
 {id:'maazan',n:'מאזן',k:'רואה חשבון',c:'#0b1330',open:1},
 {id:'helio',n:'הליו',k:'גגות סולאריים',c:'#10284d',open:1},
 {id:'bariach',n:'בריח',k:'מנעולן',c:'#e6e6e1',open:1},
 {id:'engel',n:'אנגל בריכות',k:'בריכות שחייה',c:'#06363f',open:1}
];
const by=Object.fromEntries(D.map(d=>[d.id,d]));
const clip=(id,m)=>`v/${id}${m?'-m':''}`;

/* הלוגו: שמונה להבים */
$$('.mane').forEach(g=>g.innerHTML=[...Array(8)].map((_,i)=>`<g transform="rotate(${i*45})"><use href="#flame"/></g>`).join(''));

/* סרטונים נטענים רק כשצריך */
const play=(v,on)=>{if(!v)return;if(on){if(!v.src){v.poster=v.dataset.p||`v/${v.dataset.v}.webp`;v.src=`v/${v.dataset.v}.mp4`}if(v.paused&&!RM)v.play().catch(()=>{})}else if(!v.paused)v.pause()};
$$('video[data-v]').forEach(v=>{v.preload='none';v.poster=`v/${v.dataset.v}.webp`});

/* גלילה חלקה */
let lenis=null;/* גלילה רגילה של הדפדפן: הכי מהירה */
const go=t=>{const y=typeof t==='number'?t:t.getBoundingClientRect().top+scrollY;lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:RM?'auto':'smooth'})};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(!t||a.classList.contains('send'))return;e.preventDefault();t.id==='top'?go(0):go(t)}));

/* ---------- מסך ראשון: המניפה ---------- */
const arc=$('#arc'),cap=$('#cap span'),h1=$('h1'),sub=$('.sub');
const cards=D.map((d,i)=>{const b=document.createElement('button');b.className='card3';b.style.setProperty('--c',d.c);b.setAttribute('aria-label',`${d.n}, ${d.k}`);b.innerHTML=`<img alt="" draggable="false"><video muted loop playsinline preload="none"></video>`;arc.append(b);return b});
let mx=innerWidth*.5,my=-999,pos=0,vel=0,drag=null,moved=0,idle=0,active=-1,arcIn=RM?1:0,heroP=0,G={};
const N=D.length,wrap=v=>((v%N)+N*1.5)%N-N/2;
function geo(){
  const W=mob?Math.min(vw*.52,230):Math.min(vw*.29,vh*.54,500),H=mob?Math.min(W*1.78,vh*.5):W*.625,R=mob?vw*2.1:vw*1.5;
  G={W,H,R,step:(W*(mob?1.1:1.09))/R,cy:mob?vh-H/2-vh*.045+14:vh-H/2-vh*.085};
  /* הכיתוב תמיד למעלה ונקי: המניפה מתחילה רק מתחתיו */
  const tb=sub.offsetTop+sub.offsetHeight+(mob?18:26);G.cy=Math.max(G.cy,tb+H*.54);
  cards.forEach((c,i)=>{const id=D[i].id;c.style.width=W+'px';c.style.height=H+'px';c.style.marginLeft=-W/2+'px';c.style.marginTop=-H/2+'px';$('img',c).src=clip(id,mob)+'.webp';const v=$('video',c);v.dataset.v=clip(id,mob).slice(2);v.removeAttribute('src');v.classList.remove('r')});
  active=-1}
cards.forEach(c=>$('video',c).addEventListener('playing',e=>e.target.classList.add('r')));
function drawArc(){
  const ent=1-arcIn,q=heroP,a=((Math.round(pos)%N)+N)%N;
  if(a!==active){active=a;const d=D[a];cap.textContent=`${d.n} · ${d.k}`;cards.forEach((c,i)=>{c.classList.toggle('on',i===a);c.tabIndex=i===a?0:-1;if(i!==a)play($('video',c),false)})}
  play($('video',cards[a]),introDone&&!hold);
  cards.forEach((c,i)=>{const o=wrap(i-pos),far=Math.abs(o)>(mob?2.6:3.1);c.style.visibility=far?'hidden':'visible';if(far)return;
    const th=o*G.step*(1+ent*.5+q*.35),near=cl(1-Math.abs(o)),x=G.R*Math.sin(th),y=G.cy+G.R*(1-Math.cos(th))+ent*vh*(.75+Math.abs(o)*.16)-q*vh*.1;
    c.style.zIndex=Math.round(10-Math.abs(o)*2);c.style.transform=`translate3d(${x}px,${y}px,0) rotate(${th}rad) scale(${1+near*.08})`});
  h1.style.transform=`translateY(${q*vh*.28}px)`;sub.style.transform=`translateY(${q*vh*.2}px)`;h1.style.opacity=sub.style.opacity=arcIn<1&&q===0?'':cl(1-q*1.5)}
arc.addEventListener('pointerdown',e=>{drag={x:e.clientX,p:pos,t:e.target.closest('.card3')};moved=0;vel=0;arc.classList.add('dr')});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));const np=drag.p-dx/(G.W*1.05);vel=np-pos;pos=np;idle=0},{passive:true});
const up=e=>{if(!drag)return;const t=drag.t;drag=null;arc.classList.remove('dr');tgt=Math.round(pos+vel*7);if(e.type==='pointerup'&&moved<7&&t){const i=cards.indexOf(t);if(i===active)enter(D[i]);else tgt=Math.round(pos+wrap(i-pos))}idle=0};
let tgt=0,hold=false;addEventListener('pointerup',up);addEventListener('pointercancel',up);
cards.forEach((c,i)=>c.addEventListener('click',e=>{if(e.detail===0)enter(D[i])}));
$$('#cap button').forEach(b=>b.addEventListener('click',()=>{tgt=Math.round(tgt)+ +b.dataset.go;idle=0}));
function enter(d){if(d.url)window.open(d.url,'_blank','noopener');else if(d.open)openSite(d.id);else jump(0)}

const bigM=$('footer .mane'),bigN=$('footer .nose');let spin=0;
const jump=i=>go($('#work'));

/* ---------- צופה באתרים ---------- */
const view=$('#view'),fr=$('.fr'),full=$('.full');let frame=null,back=null;
if(/claude/.test(location.hostname))full.remove();
function openSite(id){folOff();const d=by[id];back=document.activeElement;$('b',view).textContent=d.n;view.hidden=false;frame=document.createElement('iframe');frame.title=d.n;frame.allow='fullscreen';const u=`sites/${id}/index.html`;full.href=u;frame.style.opacity=0;frame.addEventListener('load',()=>{gsap.to(frame,{opacity:1,duration:.5})});frame.src=u;fr.append(frame);lenis&&lenis.stop();document.documentElement.style.overflow='hidden';
 if(!RM)gsap.fromTo(view,{clipPath:'circle(0% at 50% 60%)'},{clipPath:'circle(140% at 50% 60%)',duration:.8,ease:'power3.inOut',clearProps:'clipPath'});$('.x').focus();try{history.pushState({v:1},'')}catch(e){}}
function shut(pop){if(view.hidden)return;view.hidden=true;frame&&frame.remove();frame=null;lenis&&lenis.start();document.documentElement.style.overflow='';back&&back.focus({preventScroll:true});if(!pop)try{history.state&&history.state.v&&history.back()}catch(e){}}
$('.x').addEventListener('click',()=>shut());addEventListener('popstate',()=>shut(true));addEventListener('keydown',e=>e.key==='Escape'&&shut());
$$('.sw button').forEach(b=>b.addEventListener('click',()=>{$$('.sw button').forEach(x=>x.classList.toggle('on',x===b));fr.classList.toggle('m',b.dataset.m==='m')}));
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openSite(b.dataset.open)});

/* עוקב סמן מעל חלונות */
const fol=$('#fol'),fs=$('#fol span');let fx=0,fy=0,fOn=false;
if(!TOUCH)addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;const t=e.target.closest&&e.target.closest('.card3.on'),d=t&&D[cards.indexOf(t)];const on=!!(d&&(d.open||d.url))&&view.hidden;if(on!==fOn){fOn=on;gsap.to(fol,{opacity:on?1:0,scale:on?1:.5,duration:.25})}if(on)fs.textContent='להיכנס'},{passive:true});

const folOff=()=>{if(fOn){fOn=false;gsap.to(fol,{opacity:0,scale:.5,duration:.2,overwrite:true})}};addEventListener('scroll',()=>scrollY>vh*.12&&folOff(),{passive:true});
/* ---------- מדידות ולולאה ---------- */
const M={},foot=$('footer'),nav=$('#nav');
function measure(){vw=innerWidth;const h=innerHeight;const nm=vw<=900;if(nm!==mob||Math.abs(h-vh)>130||!M.init||(!nm)){vh=h;mob=nm;geo()}
 M.f=foot.offsetTop;{const m=$('#mid'),g=$('#msg');M.n0=g.offsetTop;M.n1=M.n0+g.offsetHeight;M.m0=m.offsetTop;M.m1=M.m0+m.offsetHeight}M.init=1}
let ly=0,introDone=RM,last=performance.now();
function tick(now){
 const ms=now-last;qual(ms);const dt=Math.min(50,ms)/16.7;last=now;lenis&&lenis.raf(now);const y=scrollY,sv=y-ly;
 ly=y;
 if(y<vh*1.1){heroP=cl(y/vh);if(!drag&&!hold){if(introDone&&heroP<.02&&!RM){idle+=dt;if(idle>210){tgt=Math.round(tgt)+1;idle=0}}pos+=(tgt-pos)*(1-Math.pow(.9,dt))}drawArc()}else if(active>-1)play($('video',cards[active]),false);
 if(y>M.f-vh){spin+=dt*.12+sv*.05;bigM.style.transform=`rotate(${spin}deg)`;const r=bigN.getBoundingClientRect(),a=TOUCH?Math.sin(now/900)*14:Math.atan2(my-(r.top+r.height/2),mx-(r.left+r.width/2))*57.3+135;bigN.style.transform=`rotate(${a}deg)`}
 if(fOn){fx+=(mx-fx)*.2*dt;fy+=(my-fy)*.2*dt;fol.style.translate=`${fx+14}px ${fy+14}px`}else{fx=mx;fy=my}
 requestAnimationFrame(tick)}
measure();addEventListener('resize',()=>{clearTimeout(M.rt);M.rt=setTimeout(measure,120)});addEventListener('load',measure);document.fonts&&document.fonts.ready.then(measure);
new ResizeObserver(()=>{clearTimeout(M.rt);M.rt=setTimeout(measure,150)}).observe(document.body);
requestAnimationFrame(tick);

/* איכות מסתגלת: מחשב חלש מצייר פחות נקודות, עם אותם אפקטים */
let Q=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?.75:1;const qf=[];let qn=0,sT=0,fast=false;
const qual=ms=>{if(document.hidden||ms>400)return;qf.push(ms);if(qf.length<50)return;const a=qf.sort((x,y)=>x-y)[30];qf.length=0;if(a>23&&Q>.4&&performance.now()-qn>1500){qn=performance.now();Q=Math.max(.4,Q*.7);dispatchEvent(new Event('lvq'))}};
addEventListener('scroll',()=>{fast=true;clearTimeout(sT);sT=setTimeout(()=>fast=false,140)},{passive:true});
window.LV={q:()=>Q,fast:()=>fast,D,WA,RM,TOUCH,go,home:{get:()=>pos,set:v=>{pos=v},hold:b=>{hold=b;tgt=Math.round(pos);idle=0},G:()=>G}};

/* ---------- פתיח ---------- */
const intro=$('#intro');
if(RM){intro.remove();arcIn=1}
else{const st={a:0},b=$('.brand .mk').getBoundingClientRect(),X=b.left+b.width/2,Y=b.top+b.height/2,sv=$('svg',intro),fl=$$('.mane>g>use',sv),ns=$('.nose',sv);
 gsap.set('h1 i',{yPercent:115});gsap.set([sub,'#cap'],{opacity:0});gsap.set('#nav',{opacity:0});
 gsap.timeline({onComplete(){intro.remove();introDone=true;window.LV.flick&&window.LV.flick()}}).timeScale(1.7)
 .fromTo(ns,{x:230,y:190},{x:0,y:0,duration:.6,ease:'power3.out'})
 .to(ns,{scale:.72,duration:.1,yoyo:true,repeat:1,transformOrigin:'50% 50%'})
 .fromTo(fl,{scale:0,rotation:-80},{scale:1,rotation:0,duration:.7,ease:'back.out(1.900)',stagger:.03,svgOrigin:'0 0'},'-=.1')
 .to(sv,{x:X-vw/2,y:Y-innerHeight/2,scale:b.width/sv.getBoundingClientRect().width,rotation:180,duration:.75,ease:'power3.inOut'},'+=.12')
 .fromTo(intro,{clipPath:`circle(150% at ${X}px ${Y}px)`},{clipPath:`circle(0% at ${X}px ${Y}px)`,duration:.75,ease:'power3.inOut'},'<.08')
 .set('#nav',{opacity:1},'-=.12')
 .to('h1 i',{yPercent:0,duration:.95,ease:'power4.out',stagger:.09},'-=.45')
 .to(st,{a:1,duration:1.5,ease:'expo.out',onUpdate(){arcIn=st.a}},'<')
 .to([sub,'#cap'],{opacity:1,duration:.5},'<.45')}
}
