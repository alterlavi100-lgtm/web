{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],RM=window.LV.RM,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const acs=$('.acs'),ac=$$('.ac'),dm=ac.map(a=>$('.dm',a)),run={};let ai=0,vis=false,held=false,tm=0;
const fill=(i,f)=>i.style.setProperty('--v',(i.value-i.min)/(i.max-i.min)*100+'%');
const sweep=(inp,up,list,d)=>{if(RM)return;const o={v:+inp.value},t=gsap.timeline();list.forEach(v=>t.to(o,{v,duration:d,ease:'power2.inOut',onUpdate:()=>{inp.value=o.v;up()}}));inp.addEventListener('pointerdown',()=>t.kill(),{once:true});return t};
/* לפני ואחרי */
{const d=$('.d-ba'),i=$('input',d),up=()=>d.style.setProperty('--p',i.value+'%');d.classList.add('fo');i.addEventListener('input',up);up();run.ba=()=>{$$('img[data-src]',d).forEach(x=>{x.src=x.dataset.src;x.removeAttribute('data-src')});sweep(i,up,[4,58],1.5)}}
/* מחשבון שצובע */
{const d=$('.d-calc'),i=$('.r1',d),b=$('p b',d),m=$('.m',d),w=$('.wl',d),pt=$('.pt',d);let l=1,sh={v:0};const up=()=>{const v=+i.value;fill(i);m.textContent=Math.round(v)+' מ״ר';w.style.setProperty('--y',12+(v-10)/70*76+'%');pt.dataset.l=l;const n=Math.round(v*(l===1?38:59)/10)*10;gsap.to(sh,{v:n,duration:.4,overwrite:true,onUpdate:()=>b.textContent=Math.round(sh.v).toLocaleString('en-US')+' ₪'})};i.addEventListener('input',up);$$('.lay button',d).forEach(x=>x.onclick=()=>{l=+x.dataset.l;$$('.lay button',d).forEach(y=>y.classList.toggle('on',y===x));up()});up();run.calc=()=>sweep(i,up,[76,44],1.3)}
/* שאלון */
{const q=$('.qz'),A=['לחבר','להורים','לעצמי'],B=['מצחיק','שימושי','מפנק'],R=[['חולצה עם בדיחה שרק אתם מבינים','תיק גב טוב','ערב המבורגרים'],['משחק קופסה','מנורת קריאה','ארוחת בוקר במיטה'],['גרביים משוגעות','אוזניות','יום חופש']];let a=0;
 const gift='<svg viewBox="0 0 120 120"><g fill="#fff"><rect x="14" y="52" width="92" height="60" rx="6"/><g class="lid"><rect x="8" y="34" width="104" height="22" rx="6"/><path d="M60 34C30 30 24 4 44 6c12 1 16 18 16 28 0-10 4-27 16-28 20-2 14 24-16 28Z" fill="none" stroke="#fff" stroke-width="8"/></g></g><path d="M60 34V112" stroke="#d9264a" stroke-width="12"/></svg>';
 const card=(h,o,cls,cb)=>{const c=document.createElement('div');c.className='qc '+(cls||'');c.innerHTML=h;const old=$('.qc.cur',q);c.classList.add('cur');q.append(c);if(old&&!RM){old.classList.remove('cur');gsap.to(old,{x:-q.clientWidth*1.1,rotation:-16,duration:.55,ease:'power2.in',onComplete:()=>old.remove()});gsap.from(c,{y:20,scale:.94,rotation:-2.5,duration:.5,ease:'back.out(1.6)'})}else old&&old.remove();$$('button',c).forEach((x,i)=>x.onclick=()=>cb(i));return c};
 const q1=()=>card(`<h4>מתנה. למי?</h4>${A.map(x=>`<button type="button">${x}</button>`).join('')}`,0,'',i=>{a=i;q2()}),q2=()=>card(`<h4>באיזה אופי?</h4>${B.map(x=>`<button type="button">${x}</button>`).join('')}`,0,'',i=>{const c=card(`${gift}<small>מצאנו:</small><h4>${R[a][i]}</h4><button type="button">עוד פעם</button>`,0,'res',q1);RM||gsap.from($('.lid',c),{y:-46,rotation:-24,transformOrigin:'20% 100%',duration:.9,delay:.35,ease:'bounce.out'})});
 q.innerHTML='<div class="qc b2"></div><div class="qc b1"></div>';q1()}
/* האוזניות בתלת־ממד: פס ראשון ואחרון, אותו מודל */
const CL=[['כחול','#2b4fd8'],['אדום','#e02a4d'],['לבן','#f1f2f6'],['כחול כהה','#16245f']];
const cs=$('.cs');cs.innerHTML=CL.map(([n,c],i)=>`<button type="button" aria-label="${n}" aria-pressed="${!i}" style="--c:${c}"></button>`).join('');
const op=$('.d-open .r'),cap=$('.cap3');let three=null,busy=null;const capUp=()=>{fill(op);const v=+op.value;cap.textContent=v<12?'אוזניות. נראה פשוט.':v<62?'פותחים.':'כל מה שיש בפנים.';three&&three.open(v/100)};op.addEventListener('input',capUp);capUp();
const boot=()=>busy||(busy=(async()=>{const T=await import('./lib/three.module.min.js'),r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;const sc=new T.Scene,cam=new T.PerspectiveCamera(30,1,.1,50);cam.position.set(0,.1,7.6);
 /* תאורת סטודיו שמשתקפת בחומר */
 {const e=new T.Scene;e.background=new T.Color('#aebddd');const bx=(x,y,z,w,h,i,c='#ffffff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};bx(0,7,2,9,5,6);bx(-7,1.5,3,2.4,8,7);bx(7,0,2,2,7,4,'#dfe8ff');bx(0,-6,0,10,8,.5,'#7488bb');bx(2,2,8,3,3,2.5);const pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(e,.03).texture;pm.dispose()}
 const k=new T.DirectionalLight('#fff',1.4);k.position.set(-3,5,5);sc.add(k);
 const M=(c,o)=>new T.MeshPhysicalMaterial({color:c,roughness:.38,metalness:0,clearcoat:.7,clearcoatRoughness:.22,...o}),body=M(CL[0][1]),soft=M('#1b2140',{roughness:.85,clearcoat:0,sheen:1,sheenRoughness:.5,sheenColor:new T.Color('#8794d0')}),met=M('#dfe3ec',{metalness:1,roughness:.2,clearcoat:0}),dark=M('#0f1533',{roughness:.6,clearcoat:.2}),gold=M('#e8b45a',{metalness:1,roughness:.28,clearcoat:0});
 const g=new T.Group;sc.add(g);const add=(p,geo,m)=>{const x=new T.Mesh(geo,m);p.add(x);return x};
 /* קשת */
 class Arc extends T.Curve{constructor(R,a){super();this.R=R;this.a=a}getPoint(t,v=new T.Vector3){const q=Math.PI*(1-t)*(1-2*this.a)+Math.PI*this.a;return v.set(Math.cos(q)*this.R*.98,Math.sin(q)*this.R*1.1,0)}}
 const band=new T.Group;g.add(band);const b1=add(band,new T.TubeGeometry(new Arc(1.34,-.02),90,.085,20),body);b1.scale.z=2.7;const pad=add(band,new T.TubeGeometry(new Arc(1.235,.17),70,.085,18),soft);pad.scale.z=2.3;
 const lathe=p=>{const q=new T.LatheGeometry(p.map(([x,y])=>new T.Vector2(x,y)).reverse(),72);q.rotateZ(-Math.PI/2);return q};
 const rnd=(R,h,b)=>{const p=[[0,h]];for(let i=0;i<=10;i++){const a=Math.PI/2*(1-i/10);p.push([R-b+Math.cos(a)*b,h-b+Math.sin(a)*b])}p.push([R*.97,0],[0,0]);return p};
 const side=s=>{const c=new T.Group;c.position.set(s*1.36,-.42,0);g.add(c);const P={},grp=n=>{P[n]=new T.Group;c.add(P[n]);return P[n]};const f=(m,sx=1)=>{m.scale.set(s*sx,1.13,1);return m};
  const y=grp('arm');const st=add(y,new T.CapsuleGeometry(.055,.62,6,14),met);st.position.set(s*.02,.52,0);const fk=add(y,new T.TorusGeometry(.6,.045,14,60,Math.PI),met);fk.rotation.y=Math.PI/2;fk.position.set(s*.02,-.02,0);fk.scale.set(1,1.1,1);
  const sh=grp('shell');f(add(sh,lathe(rnd(.62,.3,.17)),body));const rg=add(sh,new T.TorusGeometry(.4,.018,12,80),met);rg.rotation.y=Math.PI/2;rg.position.x=s*.296;rg.scale.set(1,1.13,1);const lg=add(sh,new T.CylinderGeometry(.13,.13,.02,40),met);lg.rotation.z=Math.PI/2;lg.position.x=s*.3;
  const pcb=grp('pcb');const bd=f(add(pcb,lathe([[0,.05],[.5,.05],[.5,0],[0,0]]),M('#0f7a56',{roughness:.5})));bd.position.x=-s*.02;[[.12,.2,.16,.12],[-.2,.16,.12,.18],[.05,-.2,.24,.14],[-.24,-.14,.1,.1],[.27,-.05,.08,.12]].forEach(([yy,zz,w,h],i)=>{const m=add(pcb,new T.BoxGeometry(.05,h,w),i%2?dark:gold);m.position.set(s*.05,yy,zz)});
  const dr=grp('driver');f(add(dr,lathe([[0,.02],[.12,.09],[.2,.05],[.42,.13],[.47,.13],[.5,.08],[.5,-.06],[0,-.06]]),met));const dc=f(add(dr,lathe([[0,.1],[.13,.1],[.17,.07],[.4,.12],[.4,.1],[0,.05]]),gold));dc.position.x=s*.01;
  const pl=grp('plate');f(add(pl,lathe([[0,.03],[.56,.03],[.58,0],[.56,-.03],[0,-.03]]),dark));
  const cu=grp('cush');const cc=add(cu,new T.TorusGeometry(.43,.165,24,72),soft);cc.rotation.y=Math.PI/2;cc.scale.set(1,1.13,1.05);
  return{s,P}};
 const S=[side(-1),side(1)],base={shell:0,arm:.12,pcb:-.02,driver:-.03,plate:-.04,cush:-.17},far={shell:1.32,arm:.12,pcb:.92,driver:.5,plate:.12,cush:-.42};
 let o=0,oT=0,ry=-.55,vy=0,rx=.1,host=null,on=false,last=0,dragX=null,moved=0,W=0,H=0;
 const place=()=>{const e=o*o*(3-2*o);S.forEach(({s,P})=>{for(const n in P)P[n].position.x=s*(base[n]+(far[n]-base[n])*e)});band.position.y=e*.5;const as=W/H;const cl3=host&&host.dataset.m==='open'?0:1;cam.position.z=(7.4+cl3*1.1+e*2.5)*Math.max(1,1.18/as*(1+e*.12));cam.aspect=as;cam.updateProjectionMatrix();g.position.y=-.12-e*.08+cl3*.36};
 const size=()=>{if(!host)return;W=host.clientWidth;H=host.clientHeight;if(!W||!H)return;r.setPixelRatio(Math.min(devicePixelRatio||1,1.5)*window.LV.q());r.setSize(W,H,false);place();r.render(sc,cam)};const ro=new ResizeObserver(size);addEventListener('lvq',size);
 let hf=0;const loop=n=>{if(!on)return;if(dragX===null&&(hf^=1)){requestAnimationFrame(loop);return}const d=Math.min(50,n-last)/1000;last=n;o+=(oT-o)*Math.min(1,d*7);if(dragX===null){vy*=Math.pow(.94,d*60);const idle=host.dataset.m==='open'?Math.sin(n/2600)*.42-.32:null;if(idle!==null&&Math.abs(vy)<.002)ry+=(idle-ry)*Math.min(1,d*1.6);else ry+=vy+(host.dataset.m==='open'?0:d*.42)}g.rotation.set(rx+Math.sin(n/1900)*.03,ry,0);place();r.render(sc,cam);requestAnimationFrame(loop)};
 const el=r.domElement;const dn=e=>{dragX=e.clientX;vy=0;try{el.setPointerCapture(e.pointerId)}catch(_){}};el.addEventListener('pointerdown',dn);el.addEventListener('pointermove',e=>{if(dragX===null)return;const dx=e.clientX-dragX;dragX=e.clientX;ry+=dx*.011;vy=dx*.011});['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,()=>dragX=null));
 const tc=new T.Color;
 three={open(v){oT=v},color(c){tc.set(c);gsap.to(body.color,{r:tc.r,g:tc.g,b:tc.b,duration:.6})},show(h,m){host=h;h.dataset.m=m;h.append(el);ro.disconnect();ro.observe(h);oT=m==='open'?op.value/100:0;if(m!=='open')o=0;size();if(RM){o=oT;place();r.render(sc,cam)}else if(!on){on=true;last=performance.now();requestAnimationFrame(loop)}},stop(){on=false}};return three})().catch(e=>{console.warn(e);$$('.v3').forEach(v=>v.innerHTML=`<img src="p/w3.webp" alt="">`)}));
$$('button',cs).forEach((b,i)=>b.onclick=()=>{$$('button',cs).forEach(x=>x.setAttribute('aria-pressed',x===b));three&&three.color(CL[i][1])});
run['3d']=()=>boot().then(()=>three&&vis&&dm[ai].dataset.k==='3d'&&three.show($('.v3',dm[ai]),'3d'));
let sw=null;run.open=()=>boot().then(()=>{if(three&&vis&&dm[ai].dataset.k==='open'){three.show($('.v3',dm[ai]),'open');sw&&sw.kill();sw=sweep(op,capUp,[100],2.6)}});
/* מעבר בין הפסים */
const start=()=>{if(!vis)return;const k=dm[ai].dataset.k;if(k!=='3d'&&k!=='open')three&&three.stop();run[k]&&run[k]()};
const set=i=>{ai=i;ac.forEach((a,k)=>{a.classList.toggle('on',k===i);$('.hdb',a).setAttribute('aria-expanded',k===i);$('.bd',a).inert=k!==i});start()};
ac.forEach((a,i)=>{$('.hdb',a).onclick=()=>{held=true;if(i===ai)return;const y=a.getBoundingClientRect().top;set(i);
 /* בטלפון: מה שנפתח נשאר מול העיניים בזמן שהפס שמעליו נסגר */
 if(innerWidth<=900){const goal=Math.max(16,Math.min(y,innerHeight*.16)),t0=performance.now(),st=n=>{const d=a.getBoundingClientRect().top-goal,k=Math.min(1,(n-t0)/650);scrollBy({top:RM?d:d*(.12+.88*k*k),behavior:'instant'});if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}};$('.bd',a).addEventListener('pointerdown',()=>held=true)});
ac.forEach((a,k)=>$('.bd',a).inert=k!==0);
/* מורידים את התלת־ממד מראש, כשמתקרבים */
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();(window.requestIdleCallback||setTimeout)(()=>boot())}},{rootMargin:'1400px 0px'}).observe(acs);
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v===vis)return;vis=v;clearInterval(tm);if(v){start();if(!RM&&innerWidth>900)tm=setInterval(()=>held||acs.matches(':hover')||set((ai+1)%ac.length),6500)}else three&&three.stop()},{threshold:.25}).observe(acs);
}
