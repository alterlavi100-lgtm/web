{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],RM=window.LV.RM;
const S=[
 {n:'לקבוע פגישה',a:'אתר לעסק',k:['#2447c9','#d3dbf4','#14225f'],g:[['יום',['ראשון','שלישי','חמישי']],['שעה',['10:00','13:00','17:00']]],c:'לשלוח בקשה',d:[1,0],m:a=>`היי, הגעתי מהאתר. אפשר לקבוע פגישה ביום ${a[0]} בשעה ${a[1]}?`,r:'היי, השעה פנויה. קבעתי לך.',e:'מעולה, תודה'},
 {n:'להזמין מהחנות',a:'חנות',k:['#d9264a','#fbd3db','#8f1230'],g:[['מידה',['S','M','L']],['איך מקבלים',['משלוח','איסוף','מתנה']]],c:'לשלוח הזמנה',d:[1,0],m:a=>`היי, בחרתי באתר חולצה במידה ${a[0]}. ${a[1]==='משלוח'?'אפשר במשלוח?':a[1]==='איסוף'?'אבוא לאסוף, מתי אפשר?':'אפשר לארוז כמתנה?'}`,r:'בטח. זה יהיה מוכן מחר.',e:'איזה כיף, תודה'},
 {n:'לבקש הצעת מחיר',a:'דף נחיתה',k:['#0b7285','#cfe6ea','#073b45'],g:[['מתי צריך',['השבוע','החודש','לא דחוף']],['איך לחזור',['הודעה','טלפון','וידאו']]],c:'לשלוח בקשה',d:[1,1],m:a=>`היי, ראיתי את האתר ואשמח להצעת מחיר. ${a[0]==='לא דחוף'?'זה לא דחוף':'צריך '+a[0]}, ונוח לי ב${a[1]}.`,r:'קיבלתי. אחזור עם הצעה עד הערב.',e:'מחכה, תודה'}];
const box=$('.phs'),site=$('.site'),talk=$('.talk'),lg=$('.lg'),ntf=$('.ntf'),fly=$('.fly'),chips=$$('#msg .chips button');let k=0,pick=[-1,-1],tl=null,mine=false,seen=false;
const load=i=>{k=i;const s=S[i];pick=[-1,-1];chips.forEach((c,j)=>c.setAttribute('aria-pressed',j===i));
 site.innerHTML=`<div class="top"><div class="pic" style="--a1:${s.k[0]};--a2:${s.k[1]};--a3:${s.k[2]}">${window.LV.AR[s.a]}</div></div><div class="nm2">${s.n}</div>${s.g.map((g,a)=>`<div class="g"><span>${g[0]}</span><div class="o">${g[1].map((o,b)=>`<button type="button" data-a="${a}" data-b="${b}">${o}</button>`).join('')}</div></div>`).join('')}<button type="button" class="go2">${s.c}</button><div class="finger"></div>`;
 lg.innerHTML='';talk.classList.remove('op');box.classList.remove('sb');gsap.set(ntf,{opacity:0,y:'-130%'});gsap.set(fly,{opacity:0})};
const choose=(a,b)=>{pick[a]=b;$$(`.o button[data-a="${a}"]`,site).forEach(x=>x.classList.toggle('on',+x.dataset.b===b));const im=$('.pic svg',site);im&&(im.style.transform=`scale(${1.02+.05*(pick[0]+pick[1])})`)};
const say=(t,me)=>{const p=document.createElement('p');if(me)p.className='me';p.textContent=t;lg.append(p);if(!RM)gsap.from(p,{y:24,scale:.85,opacity:0,duration:.45,ease:'back.out(1.6)',transformOrigin:me?'100% 100%':'0% 100%'})};
const dots=me=>{const p=document.createElement('p');p.className='dots'+(me?' me':'');p.innerHTML='<i></i><i></i><i></i>';lg.append(p);return p};
const text=()=>{const s=S[k];return s.m(pick.map((p,a)=>s.g[a][1][p<0?s.d[a]:p]))};
function send(){const s=S[k];pick=pick.map((p,a)=>p<0?s.d[a]:p);pick.forEach((p,a)=>choose(a,p));const t=text();$('span',ntf).textContent=t;fly.textContent=t;let dd;
 if(RM){talk.classList.add('op');box.classList.add('sb');lg.innerHTML='';say(t);say(s.r,1);return}
 const mob=innerWidth<=900,B=box.getBoundingClientRect(),g=$('.go2',site).getBoundingClientRect(),q=$('.fb .bdy').getBoundingClientRect(),x0=g.left-B.left+g.width/2-100,y0=g.top-B.top-30,x1=mob?B.width/2-100:q.left-B.left+q.width/2-100,y1=mob?60:q.top-B.top+50;
 tl&&tl.kill();tl=gsap.timeline();tl.to('.go2',{scale:.92,duration:.12,yoyo:true,repeat:1})
 .set(fly,{x:x0,y:y0,scale:.3,opacity:0,rotation:0}).to(fly,{opacity:1,scale:1,duration:.35,ease:'back.out(1.8)'})
 .call(()=>mob&&box.classList.add('sb'),null,'+=.35')
 .to(fly,{x:x1,duration:.95,ease:'power2.inOut'},'>').to(fly,{y:y0-140,duration:.47,ease:'power2.out'},'<').to(fly,{y:y1,duration:.48,ease:'power2.in'},'>').to(fly,{rotation:-8,duration:.95,ease:'none'},'<-.47')
 .to(fly,{scale:.35,opacity:0,duration:.18}).to(ntf,{y:'0%',opacity:1,duration:.55,ease:'back.out(1.5)'},'<')
 .fromTo('.fb .bdy',{x:-3},{x:3,duration:.05,yoyo:true,repeat:7,clearProps:'x'},'<')
 .to(ntf,{scale:.94,duration:.14,yoyo:true,repeat:1},'+=1.3').to(ntf,{opacity:0,duration:.25}).call(()=>talk.classList.add('op'),null,'<').call(()=>say(t),null,'+=.55')
 .call(()=>dd=dots(1),null,'+=1.4').call(()=>{dd.remove();say(s.r,1)},null,'+=1.1').call(()=>dd=dots(),null,'+=1.2').call(()=>{dd.remove();say(s.e)},null,'+=1')
 .call(()=>{if(!mine&&on)next()},null,'+=3.6').set(ntf,{scale:1,y:'-130%'})}
let on=false;
function demo(){const s=S[k],f=$('.finger',site),sc=site;tl&&tl.kill();tl=gsap.timeline({delay:.7});if(RM){send();return}
 const pos=e=>{let x=e.offsetWidth/2,y=e.offsetHeight/2;for(let n=e;n&&n!==sc;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}return{left:x,top:y}};
 const steps=[...s.d.map((b,a)=>[$(`.o button[data-a="${a}"][data-b="${b}"]`,site),()=>choose(a,b)]),[$('.go2',site),()=>{gsap.to(f,{opacity:0,duration:.2});send()}]];
 tl.set(f,{opacity:0}).to(f,{opacity:1,duration:.25});steps.forEach(([e,fn])=>tl.to(f,{left:()=>pos(e).left,top:()=>pos(e).top,duration:.75,ease:'power2.inOut'}).to(f,{scale:.7,duration:.12}).call(fn).to(f,{scale:1,duration:.2}).to({},{duration:.35}))}
const next=()=>{load((k+1)%S.length);demo()};
const stop=()=>{mine=true;tl&&tl.kill();const f=$('.finger',site);f&&(f.style.opacity=0)};
chips.forEach((c,i)=>c.onclick=()=>{mine=false;tl&&tl.kill();load(i);demo()});
site.addEventListener('click',e=>{const o=e.target.closest('.o button'),g=e.target.closest('.go2');if(o){stop();choose(+o.dataset.a,+o.dataset.b)}else if(g){stop();lg.innerHTML='';talk.classList.remove('op');gsap.set(ntf,{opacity:0,y:'-130%',scale:1});send()}});
load(0);
const st=$('.phs');new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!seen){seen=true;demo()}else if(tl)on?tl.resume():tl.pause()},{threshold:.4}).observe(st);
}
