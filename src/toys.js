{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),{D,WA,RM}=window.LV,T=id=>$('.t-'+id),fmt=n=>Math.round(n).toLocaleString('en-US');
const wall=$('.wall'),tiles=$$('.t'),toys={};
/* מחוון: מתעדכן, זוכר אם נגעו בו, ומדגים את עצמו פעם אחת */
function slider(inp,fn){const up=()=>{const a=+inp.min,b=+inp.max;inp.style.setProperty('--v',(inp.value-a)/(b-a)*100+'%');fn(+inp.value)};let tw=null;
 const stop=()=>{tw&&tw.kill();tw=null};inp.addEventListener('input',()=>{stop();up()});inp.addEventListener('pointerdown',stop);up();
 return{set(v){inp.value=v;up()},stop,demo(list,dur){if(RM){this.set(list[list.length-1]);return}const o={v:+inp.value};tw=gsap.timeline();list.forEach(v=>tw.to(o,{v,duration:dur,ease:'power2.inOut',onUpdate:()=>{inp.value=o.v;up()}}))}}}
const clip=(t,on)=>$$('video[data-v]',t).forEach(v=>{if(on){if(!v.src){v.poster=`v/${v.dataset.v}.webp`;v.src=`v/${v.dataset.v}.mp4`}RM||v.play().catch(()=>{})}else v.pause()});
const load=t=>$$('img[data-src]',t).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});

/* אלומה: האור עולה */
toys.aluma=t=>{const lit=$('.lit',t),s=slider($('.r',t),v=>lit.style.opacity=v/100);return()=>s.demo([100,72],1.5)};

/* אנגל: מהסימון ועד המים */
toys.engel=t=>{const box=$('.fr10',t),N=['מסמנים','חופרים','מצע','ברזל וצנרת','יוצקים','קירות','מכינים','אריחים','ריצוף','מים'],im=N.map((_,i)=>{const g=new Image;g.alt='';g.src=`p/bs${String(i+1).padStart(2,'0')}.webp`;g.decoding='async';box.append(g);return g}),lb=$('.stp',t),r=$('.r',t);let wt=null;setTimeout(()=>{wt=water(t,box,im[9]);wt&&wt.show(+r.value>898)},0);
 const s=slider(r,v=>{const f=v/100,i=Math.floor(f),k=f-i;im.forEach((g,j)=>g.style.opacity=j===i?1:j===i+1?cl((k-.3)/.4):0);lb.textContent=N[Math.round(f)];wt&&wt.show(f>8.98)});
 r.addEventListener('change',()=>{const o={v:+r.value};gsap.to(o,{v:Math.round(o.v/100)*100,duration:.3,onUpdate:()=>s.set(o.v)})});return()=>s.demo([900],4.5)};

/* מים אמיתיים: התמונה נשברת בגלים איפה שנוגעים */
function water(t,box,img){if(RM)return null;const c=document.createElement('canvas');c.width=720;c.height=980;c.className='wtr';const g=c.getContext('webgl',{premultipliedAlpha:true,alpha:true});if(!g)return null;box.append(c);
 const V='attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}',F=`precision highp float;varying vec2 u;uniform sampler2D i;uniform float t;uniform vec4 d[8];
 float side(vec2 p,vec2 a,vec2 b){vec2 e=normalize(b-a);return e.x*(p.y-a.y)-e.y*(p.x-a.x);}
 void main(){vec2 p=u*vec2(720.,980.);float m=min(min(side(p,vec2(126.,405.),vec2(345.,364.)),side(p,vec2(345.,364.),vec2(690.,606.))),min(side(p,vec2(690.,606.),vec2(345.,742.)),side(p,vec2(345.,742.),vec2(126.,405.))));float k=smoothstep(3.,26.,m);if(m<1.){gl_FragColor=vec4(0.);return;}
 vec2 q=vec2(p.x,p.y*1.35);vec2 o=vec2(sin(q.y*.055+t*1.3)+.6*sin(q.x*.031-t*.9),cos(q.x*.047+t*1.1)+.6*sin(q.y*.037+t*.7))*1.7;float s=0.;
 for(int n=0;n<8;n++){vec4 r=d[n];if(r.w<=0.)continue;float a=t-r.z;if(a<0.||a>3.2)continue;vec2 v=q-vec2(r.x,r.y*1.35);float l=length(v)+.001,w=l-a*150.;float e=exp(-w*w/1500.)*exp(-a*1.35)*r.w;float h=sin(w*.16)*e;o+=v/l*h*17.;s+=h;}
 vec3 c=texture2D(i,(p+o*k)/vec2(720.,980.)).rgb;float sh=pow(max(0.,sin(q.x*.05+q.y*.02+t*.8+o.x*.5)*sin(q.y*.06-t*.6+o.y*.5)),7.)*.13;c+=(sh+max(0.,s)*.42)*vec3(.85,1.,1.)*k-max(0.,-s)*.14*k;float al=smoothstep(1.,4.,m);gl_FragColor=vec4(c*al,al);}`;
 const sh=(y,z)=>{const o=g.createShader(y);g.shaderSource(o,z);g.compileShader(o);return o},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,V));g.attachShader(P,sh(g.FRAGMENT_SHADER,F));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){c.remove();return null}g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(P,'p');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 const ut=g.getUniformLocation(P,'t'),ud=g.getUniformLocation(P,'d'),dr=new Float32Array(32);let di=0,on=false,run=false,ok=false,last=0,lp=[0,0];
 const tex=()=>{g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,img);ok=true;kick()};
 const now=()=>performance.now()/1000%1000,drop=(x,y,p)=>{dr.set([x,y,now(),p],di*4);di=(di+1)%8};
 const loop=()=>{if(!on||!ok||t.dataset.v!=='1'){run=false;return}const n=now();if(n-last>2.6){last=n;drop(250+Math.random()*250,440+Math.random()*150,.45)}g.uniform1f(ut,n);g.uniform4fv(ud,dr);g.drawArrays(g.TRIANGLES,0,3);requestAnimationFrame(loop)},kick=()=>{if(!run&&on&&ok){run=true;requestAnimationFrame(loop)}};
 img.complete&&img.naturalWidth?tex():img.addEventListener('load',tex);
 const at=e=>{const b=box.getBoundingClientRect(),s=Math.max(b.width/720,b.height/980);return[(e.clientX-b.left-(b.width-720*s)*.6)/s,(e.clientY-b.top-(b.height-980*s)*.45)/s]};
 box.addEventListener('pointerdown',e=>drop(...at(e),1));box.addEventListener('pointermove',e=>{const p=at(e);if(Math.hypot(p[0]-lp[0],p[1]-lp[1])>46){lp=p;drop(...p,.55)}});
 const w0=t.__wake;t.__wake=()=>{w0&&w0();kick()};return{show(v){if(v===on)return;on=v;c.style.opacity=v?1:0;kick()}}}

/* כיוון: 736 נקודות, אחת לכל מסלול */
toys.kivun=t=>{const c=$('canvas',t),x=c.getContext('2d'),G=[['חינוך',99,'#ffd257'],['הנדסאים',80,'#ffffff'],['מחשבים',76,'#a9f0ff'],['עסקים',73,'#ffd257'],['הנדסה',69,'#ffffff'],['בריאות',67,'#a9f0ff'],['חברה',61,'#0b2553'],['מדעים',57,'#ffd257'],['רוח',51,'#ffffff'],['אמנויות',46,'#a9f0ff'],['טיפול',43,'#ffd257'],['משפטים',14,'#0b2553']];
 const P=[];G.forEach((g,k)=>{for(let i=0;i<g[1];i++)P.push({k,x:0,y:0,tx:0,ty:0,r:4,tr:4,d:Math.random()})});const mixd=P.map((_,i)=>i).sort((a,b)=>P[a].d-P[b].d);
 let W=0,H=0,R=1,sel=-1,mx=-999,my=-999,run=false,num={v:736};const out=$('.cnt b',t),ch=$('.ch',t);
 const lay=()=>{const top=58,av=H-top-14,cx=W/2,cy=top+av/2,R0=Math.min(W*.39,av*.49);if(sel<0){mixd.forEach((pi,i)=>{const p=P[pi],a=i*2.39996,r=R0*Math.sqrt((i+.5)/P.length);p.tx=cx+Math.cos(a)*r*1.12;p.ty=cy+Math.sin(a)*r;p.tr=R0/38})}
  else{let i=0,o=0;const n=G[sel][1],rr=Math.min(R0*.72,R0*.135*Math.sqrt(n)*.8);P.forEach(p=>{if(p.k===sel){const a=i*2.39996,r=rr*Math.sqrt((i+.5)/n);p.tx=cx+Math.cos(a)*r;p.ty=cy+Math.sin(a)*r;p.tr=rr/Math.sqrt(n)*.8;i++}else{const a=o*2.39996,q=R0*(.88+.07*((o*7)%3));p.tx=cx+Math.cos(a)*q*1.06;p.ty=cy+Math.sin(a)*q;p.tr=1.7;o++}})}};
 const size=()=>{R=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight-ch.offsetHeight-18;c.width=W*R;c.height=c.clientHeight*R;lay();if(!P[0].x)P.forEach(p=>{p.x=W/2+(p.d-.5)*W*2;p.y=H*1.6});kick()};
 const draw=()=>{x.setTransform(R,0,0,R,0,0);x.clearRect(0,0,W,c.clientHeight);let mv=0;for(const p of P){let tx=p.tx,ty=p.ty;const dx=p.x-mx,dy=p.y-my,d=dx*dx+dy*dy;if(d<3600){const f=(60-Math.sqrt(d))/60*22,l=Math.sqrt(d)||1;tx+=dx/l*f;ty+=dy/l*f}const s=.07+p.d*.07;p.x+=(tx-p.x)*s;p.y+=(ty-p.y)*s;p.r+=(p.tr-p.r)*.1;mv=Math.max(mv,Math.abs(tx-p.x)+Math.abs(ty-p.y));x.fillStyle=G[p.k][2];x.globalAlpha=sel<0||p.k===sel?1:.5;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}if(mv>.2&&t.dataset.v==='1')requestAnimationFrame(draw);else run=false};
 const kick=()=>{if(!run){run=true;requestAnimationFrame(draw)}};
 const pick=k=>{sel=sel===k?-1:k;$$('button',ch).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===sel));gsap.to(num,{v:sel<0?736:G[sel][1],duration:.7,onUpdate:()=>out.textContent=Math.round(num.v)});$('.cnt span',t).textContent=sel<0?'מסלולי לימוד':'מסלולים ב'+G[sel][0];lay();kick()};
 ch.innerHTML=[0,2,3,4,5,7,9].map(k=>`<button type="button" aria-pressed="false" data-k="${k}">${G[k][0]}</button>`).join('');ch.addEventListener('click',e=>{const b=e.target.closest('button');b&&pick(+b.dataset.k)});
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;kick()});c.addEventListener('pointerleave',()=>{mx=-999;kick()});new ResizeObserver(size).observe(c);t.__wake=kick;size();return()=>{}};

/* מאזן: אותו חישוב שיש באתר עצמו */
toys.maazan=t=>{const B=[[7010,.10],[10060,.14],[19000,.20],[25100,.31],[46690,.35],[60130,.47],[Infinity,.50]],PT=242,PS=2.25,tax=(x,k)=>{let s=0,p=0;for(const[c,r]of B){const q=c*k;if(x<=p)break;s+=(Math.min(x,q)-p)*r;p=q}return s};
 const rc=$('.rc',t),a=$('.a',t),b=$('.b',t),c=$('.c',t);let S=14000,Mo=12,sh={v:0};const nis=n=>`${fmt(n)} ₪`;
 const calc=()=>{const paid=Math.max(0,tax(S,1)-PT*PS)*Mo,due=Math.max(0,tax(S*Mo,12)-PT*PS*12),back=Math.max(0,paid-due);a.textContent=nis(paid);b.textContent=nis(due);gsap.to(sh,{v:back,duration:.45,overwrite:true,onUpdate:()=>c.textContent=nis(sh.v)});rc.style.setProperty('--ry','0%')};
 const s1=slider($('.rs',t),v=>{S=v;$('.sv',t).textContent=nis(v);calc()}),s2=slider($('.rm',t),v=>{Mo=Math.round(v);$('.mv',t).textContent=Mo;calc()});rc.style.setProperty('--ry','-100%');
 return()=>{if(RM){rc.style.setProperty('--ry','0%');s2.set(6);return}gsap.fromTo(rc,{'--ry':'-100%'},{'--ry':'0%',duration:1.5,ease:'steps(14)'});s2.demo([5],2.2)}};

toys.momentum=t=>window.LV.dawn?window.LV.dawn(t):()=>{};

/* הליו: מזיזים את השמש */
toys.helio=t=>{const sun=$('.sun',t),dk=$('.dusk',t),kw=$('.kw',t),r=$('.r',t),toy=$('.toy',t);let W=0,H=0,cur=420;
 const put=v=>{cur=v;const k=(v-300)/900,h=Math.sin(k*Math.PI);W=toy.clientWidth;H=toy.clientHeight-70;sun.style.transform=`translate(${W*(.08+.84*k)}px,${H*(.66-.5*h)}px) scale(${1.25-.35*h})`;const m=1-cl(h*1.5);dk.style.background=`linear-gradient(rgba(${40+m*30},${60},${130},${m*.85}),rgba(255,${190-m*70},${120-m*40},${m*.8}) 75%,rgba(60,40,70,${m*.75}))`;const hh=Math.floor(v/60),mm=Math.floor(v%60/10)*10;kw.innerHTML=`<bdi>${hh}:${String(mm).padStart(2,'0')}</bdi> · ${Math.round(Math.pow(h,1.3)*100)}% ייצור`};
 const s=slider(r,put);sun.addEventListener('pointerdown',e=>{s.stop();sun.setPointerCapture(e.pointerId);sun.onpointermove=m=>{const b=toy.getBoundingClientRect();s.set(cl(((m.clientX-b.left)/W-.08)/.84)*900+300)}});['pointerup','pointercancel'].forEach(n=>sun.addEventListener(n,()=>sun.onpointermove=null));new ResizeObserver(()=>put(cur)).observe(toy);return()=>s.demo([720,1010],2.2)};

/* בריח: חמישה פינים על קו אחד */
toys.bariach=t=>{const sv=$('.lock',t),hint=$('.hint',t),st=17,X=[140,220,300,380,460],G=[2,3,1,4,2],h=[0,1,3,1,0],Y=176,B=272;
 sv.innerHTML=`<defs><linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dc96"/><stop offset=".3" stop-color="#d9ab4d"/><stop offset=".75" stop-color="#a87723"/><stop offset="1" stop-color="#7d5514"/></linearGradient><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c48f34"/><stop offset=".5" stop-color="#e9c471"/><stop offset="1" stop-color="#9a6a1c"/></linearGradient><linearGradient id="sl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b9299"/><stop offset=".4" stop-color="#f5f7f8"/><stop offset="1" stop-color="#7a8188"/></linearGradient><linearGradient id="ky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f3"/><stop offset="1" stop-color="#9aa2a9"/></linearGradient></defs>
 <rect x="84" y="-84" width="432" height="402" rx="34" fill="url(#br)"/><rect x="84" y="-84" width="432" height="402" rx="34" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>
 ${X.map(x=>`<rect x="${x-19}" y="-60" width="38" height="${Y+60}" rx="8" fill="#3a2608"/>`).join('')}
 <g class="pl"><rect x="84" y="${Y}" width="432" height="122" fill="url(#pg)"/>${X.map(x=>`<rect x="${x-19}" y="${Y}" width="38" height="104" fill="#3a2608"/>`).join('')}<g class="key"><path class="bl" fill="url(#ky)"/><circle cx="566" cy="272" r="48" fill="url(#ky)"/><circle cx="580" cy="272" r="13" fill="#eef2fb"/></g></g>
 <line class="ln" x1="84" x2="516" y1="${Y}" y2="${Y}" stroke="#fff" stroke-width="3" stroke-dasharray="7 7"/>
 ${X.map((x,i)=>`<g class="pin" tabindex="0" role="button" aria-label="פין ${i+1}" data-i="${i}"><rect x="${x-39}" y="-70" width="78" height="380" fill="transparent"/><path class="sp" fill="none" stroke="#e8ecef" stroke-width="3.500"/><g><rect class="tp2" x="${x-15}" width="30" height="46" rx="5" fill="url(#sl)"/><rect class="bt" x="${x-15}" width="30" rx="5" fill="#d9264a"/></g></g>`).join('')}`;
 const pins=$$('.pin',sv),bl=$('.bl',sv),ln=$('.ln',sv),vis=h.slice();
 const paint=()=>{let d=`M96 306 L96 ${B+12}`;X.forEach((x,i)=>{const y=B-vis[i]*st;d+=` L${x-22} ${B-34+18} L${x-11} ${y} L${x+11} ${y}`});d+=` L516 ${B-16} L540 ${B-16} L540 306Z`;bl.setAttribute('d',d);
  pins.forEach((p,i)=>{const L=B-Y-G[i]*st,y=B-vis[i]*st-L,x=X[i],b=$('.bt',p),q=$('.tp2',p);b.setAttribute('y',y);b.setAttribute('height',L);b.setAttribute('fill',h[i]===G[i]?'#ffffff':'#d9264a');q.setAttribute('y',y-48);const a=-54,z=y-50,n=11;let s=`M${x} ${a}`;for(let k=1;k<=n;k++)s+=` L${x+(k%2?11:-11)} ${a+(z-a)*k/n}`;$('.sp',p).setAttribute('d',s)})};
 let done=false;const tap=i=>{if(done)return;h[i]=(h[i]+1)%5;gsap.to(vis,{[i]:h[i],duration:.35,ease:'back.out(2)',onUpdate:paint});paint();if(h.every((v,k)=>v===G[k])){done=true;setTimeout(()=>{ln.setAttribute('stroke','#14225f');ln.removeAttribute('stroke-dasharray');gsap.timeline().to(sv,{rotation:-2,duration:.1,yoyo:true,repeat:3}).to($('.key',sv),{x:22,duration:.35,ease:'power2.out'}).to($('.key',sv),{x:0,duration:.25});t.__open&&t.__open();hint.innerHTML='<button type="button">נפתח. לנעול שוב</button>';$('button',hint).onclick=()=>{done=false;t.__shut&&t.__shut();[0,1,3,1,0].forEach((v,k)=>{h[k]=v;gsap.to(vis,{[k]:v,duration:.5,onUpdate:paint})});ln.setAttribute('stroke','#fff');ln.setAttribute('stroke-dasharray','7 7');hint.textContent='לוחצים על הפינים עד שכולם יושבים על הקו'}},380)}};
 pins.forEach((p,i)=>{p.addEventListener('click',()=>tap(i));p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(i)}})});paint();t.__tap=tap;t.__need=()=>h.findIndex((v,k)=>v!==G[k]);return()=>{if(!RM&&!t.__open)setTimeout(()=>h[0]===0&&(tap(0),setTimeout(()=>h[0]===1&&tap(0),450)),700)}};

window.LV.toys=toys;window.LV.slider=slider;
/* הופעה והדגמה */
const ready=new WeakMap;
const boot=t=>{if(ready.has(t))return;load(t);ready.set(t,toys[t.dataset.id](t))};
const pre=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){boot(e.target);pre.unobserve(e.target)}}),{rootMargin:'900px 900px'});
const vis=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target,r=e.intersectionRatio,v=r>.22;t.dataset.v=v?'1':'0';if(r>.05)t.classList.add('on');v&&t.__wake&&t.__wake();clip(t,r>.34)}),{threshold:[0,.06,.22,.34,.5]});
const demo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){boot(e.target);setTimeout(ready.get(e.target),450);demo.unobserve(e.target)}}),{threshold:.55});
window.LV.start=()=>tiles.forEach(t=>{pre.observe(t);vis.observe(t);demo.observe(t)});
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');rv.unobserve(e.target)}}),{threshold:.3});$$('.rv').forEach(h=>rv.observe(h));

/* טלפון: שורת שמות מעל הלוח */
const nm=$('.names');nm.innerHTML=tiles.map((t,i)=>`<button type="button"${i?'':' class="on"'}>${$('h3',t).firstChild.textContent}</button>`).join('');const nb=$$('button',nm);
nb.forEach((b,i)=>b.onclick=()=>{const r=tiles[i].getBoundingClientRect();wall.scrollBy({left:r.left+r.width/2-innerWidth/2,behavior:RM?'auto':'smooth'})});
let nr=0;wall.addEventListener('scroll',()=>{if(nr)return;nr=requestAnimationFrame(()=>{nr=0;const c=innerWidth/2;let b=0,m=1e9;tiles.forEach((t,i)=>{const r=t.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-c);if(d<m){m=d;b=i}});if(!nb[b].classList.contains('on')){nb.forEach((x,i)=>x.classList.toggle('on',i===b));const p=nb[b];nm.scrollTo({left:p.offsetLeft-nm.clientWidth/2+p.offsetWidth/2,behavior:'smooth'})}})},{passive:true});

/* ---------- איך זה נבנה ---------- */
const mini=$('.mini'),hl=$$('#how li');$('.mini .fl').outerHTML='<!--f-->';
{const ph=document.createElement('div');ph.innerHTML=FL();const f=ph.firstChild;f.setAttribute('preserveAspectRatio','xMidYMid meet');$('.pg',mini).insertBefore(f,$('.cd',mini))}
let hs=-1,ht=0,hv=false,hp=0;const hset=i=>{hs=i;hp=0;mini.dataset.s=i+1;hl.forEach((l,k)=>{l.classList.toggle('on',k===i);l.style.setProperty('--p',k<i?1:0)})};
hl.forEach((l,i)=>$('button',l).onclick=()=>hset(i));
const hrun=n=>{if(!hv)return;const d=Math.min(60,n-ht);ht=n;if(!RM){hp+=d/3800;hl[hs].style.setProperty('--p',Math.min(1,hp));if(hp>=1)hset((hs+1)%4)}requestAnimationFrame(hrun)};
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!hv){hv=true;if(hs<0)hset(RM?3:0);ht=performance.now();requestAnimationFrame(hrun)}else if(!v)hv=false},{threshold:.35}).observe(mini);

/* ---------- להרכיב אתר ---------- */
function FL(){return `<svg class="fl" viewBox="0 0 300 260" preserveAspectRatio="xMidYMax meet">${[[60,95,'#ff7a1a',30],[150,55,'#d61f5c',40],[235,105,'#ffb400',28],[108,150,'#8d3bd1',22],[200,165,'#ff5f8f',20]].map(([x,y,c,r],i)=>`<path d="M${x} 262Q${x+(i%2?14:-14)} ${(262+y)/2} ${x} ${y}" stroke="#4a6b2a" stroke-width="6" fill="none"/><g class="hd2" style="--d:${-i*.5}s">${[...Array(8)].map((_,k)=>`<ellipse cx="${x}" cy="${y-r*.78}" rx="${r*.34}" ry="${r*.6}" fill="${c}" transform="rotate(${k*45} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r*.36}" fill="#5a2a08"/></g>`).join('')}</svg>`}
/* ציורים כלליים, שנצבעים בצבע שנבחר */
const AR={
'אתר לעסק':`<svg class="art" viewBox="0 0 400 400"><circle cx="205" cy="185" r="165" fill="var(--a2)"/><rect x="70" y="150" width="270" height="215" rx="8" fill="#fff"/><rect x="70" y="345" width="270" height="20" fill="var(--a3)"/><g class="aw"><path d="M52 92H358L376 168H34Z" fill="var(--a1)"/><path d="M103 92 95 168H34L52 92ZM205 92V168H147L154 92ZM307 92 315 168H262L256 92Z" fill="#fff" opacity=".9"/><path d="M34 168a30 24 0 0 0 57 0 30 24 0 0 0 57 0 30 24 0 0 0 57 0 30 24 0 0 0 57 0 30 24 0 0 0 57 0 30 24 0 0 0 57 0Z" fill="var(--a3)"/></g><rect x="96" y="216" width="122" height="100" rx="6" fill="var(--a2)"/><path d="M96 280 150 216H190L122 316H96Z" fill="#fff" opacity=".6"/><rect x="244" y="214" width="72" height="151" rx="6" fill="var(--a1)"/><circle cx="302" cy="294" r="6" fill="#fff"/><g class="sg"><rect x="256" y="236" width="48" height="26" rx="5" fill="#fff"/><path d="M264 249h32" stroke="var(--a1)" stroke-width="5" stroke-linecap="round"/></g><path d="M350 365v-46" stroke="#3f7a3a" stroke-width="7"/><path d="M350 330c-34-4-34-36-28-50 22 6 30 26 28 50Zm0-14c30-2 34-30 28-46-20 6-30 22-28 46Z" fill="#5aa04f"/></svg>`,
'חנות':`<svg class="art" viewBox="0 0 400 400"><circle cx="200" cy="200" r="168" fill="var(--a2)"/><g class="f1"><path d="M112 150H288L306 360H94Z" fill="var(--a1)"/><path d="M94 360 104 240 306 360Z" fill="var(--a3)" opacity=".55"/><path d="M152 178V130a48 48 0 0 1 96 0v48" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M160 262q40 44 80 0" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></g><g class="f2"><path d="M296 52 372 78 350 160 276 132Z" fill="#fff"/><circle cx="302" cy="74" r="8" fill="var(--a2)"/><path d="M302 112l42 14" stroke="var(--a1)" stroke-width="8" stroke-linecap="round"/></g><g class="f3"><rect x="28" y="262" width="96" height="96" rx="8" fill="#fff"/><path d="M28 296H124M76 262V358" stroke="var(--a1)" stroke-width="11"/><path d="M76 262c-34-8-30-42-8-34 8 4 8 34 8 34s0-30 10-34c22-6 24 28-10 34Z" fill="var(--a3)"/></g></svg>`,
'דף נחיתה':`<svg class="art" viewBox="0 0 400 400"><g class="ry">${[...Array(16)].map((_,i)=>`<path d="M200 200 186 -40H214Z" fill="var(--a2)" transform="rotate(${i*22.5} 200 200)"/>`).join('')}</g><g class="f1"><rect x="62" y="152" width="276" height="104" rx="52" fill="var(--a3)"/><rect x="62" y="138" width="276" height="104" rx="52" fill="var(--a1)"/><path d="M236 190H150m34-30-34 30 34 30" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g><g class="f2"><path d="M258 214 262 336 292 308 316 356 340 344 316 298 356 294Z" fill="#fff" stroke="var(--a3)" stroke-width="7" stroke-linejoin="round"/></g></svg>`,
'אתר אישי':`<svg class="art" viewBox="0 0 400 400"><path d="M50 400V200a150 150 0 0 1 300 0V400Z" fill="var(--a2)"/><path d="M84 400c0-92 50-128 116-128s116 36 116 128Z" fill="var(--a1)"/><path d="M172 236h56v44c0 34-56 34-56 0Z" fill="#dc9f7e"/><g class="f2"><ellipse cx="200" cy="182" rx="58" ry="68" fill="#f0b896"/><path d="M138 178c-8-62 26-88 68-86 46 0 66 34 56 86-6-22-16-36-34-42-28 10-62 8-76 6-8 10-12 22-14 36Z" fill="var(--a3)"/><path d="M178 210q22 20 44 0" fill="none" stroke="#7d3b2a" stroke-width="6" stroke-linecap="round"/><circle cx="178" cy="182" r="6" fill="#3a2320"/><circle cx="222" cy="182" r="6" fill="#3a2320"/></g><g class="f3"><path d="M294 96h84a16 16 0 0 1 16 16v34a16 16 0 0 1-16 16h-46l-22 22v-22h-16a16 16 0 0 1-16-16v-34a16 16 0 0 1 16-16Z" fill="#fff"/><circle cx="312" cy="129" r="7" fill="var(--a1)"/><circle cx="336" cy="129" r="7" fill="var(--a1)"/><circle cx="360" cy="129" r="7" fill="var(--a1)"/></g></svg>`,
'משהו אחר':`<svg class="art" viewBox="-200 -200 400 400"><circle r="168" fill="var(--a2)"/><g class="ry2" fill="var(--a1)">${[...Array(8)].map((_,i)=>`<g transform="rotate(${i*45}) scale(1.55)"><use href="#flame"/></g>`).join('')}</g><g class="f2" transform="scale(1.5)"><use href="#cur" fill="var(--a3)"/></g></svg>`};
window.LV.AR=AR;
const PT=['<svg viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice"><rect width="120" height="150" fill="var(--a2)"/><circle cx="60" cy="58" r="36" fill="var(--a1)"/><circle cx="60" cy="58" r="17" fill="#fff"/></svg>','<svg viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice"><rect width="120" height="150" fill="var(--a1)"/><path d="M-10 92Q20 56 50 92T110 92T170 92V170H-10Z" fill="var(--a3)"/><path d="M-10 58Q20 22 50 58T110 58T170 58" fill="none" stroke="#fff" stroke-width="9"/></svg>','<svg viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice"><rect width="120" height="150" fill="var(--a2)"/><path d="M22 92V24H60a34 34 0 0 1 0 68Z" fill="var(--a3)"/><circle cx="92" cy="30" r="13" fill="var(--a1)"/></svg>'];
const Z={'אתר לעסק':{s:'כל מה שצריך לדעת, במקום אחד.',c:'דברו איתנו',q:['במה אפשר לעזור',['שירותים','עבודות','איפה אנחנו']],w:'אתר לעסק'},'חנות':{s:'בוחרים, משלמים, וזה כבר בדרך.',c:'לחנות',q:['מה בא לכם היום',['חדש','הכי נמכר','מתנות']],w:'חנות'},'דף נחיתה':{s:'דבר אחד ברור, וכפתור אחד גדול.',c:'אני בפנים',q:['ככה זה עובד',['משאירים שם','מדברים','מתחילים']],w:'דף נחיתה'},'אתר אישי':{s:'מי אני, מה אני עושה, ואיך מדברים.',c:'לכתוב לי',q:['קצת עליי',['מה עשיתי','מה אני אוהב','איפה למצוא']],w:'אתר אישי'},'משהו אחר':{s:'עוד לא ראיתם אתר כזה.',c:'לגלות',q:['מתחילים מהרעיון',['מספרים','משרטטים','בונים']],w:'משהו אחר, יש לי רעיון'}};
const CO=[['כחול','#2447c9'],['אדום','#d9264a'],['ירוק','#0a7d55'],['סגול','#6a35c9'],['טורקיז','#0b7285'],['שחור','#20222b']];
const pk={biz:'אתר לעסק',sty:'נקי',col:'כחול'},ST=['נקי','נועז','יוקרתי'],inp=$('.nmf input'),send=$('#build .send'),scr=$$('.pvw .scr'),EM='השם שלכם';send.target='_blank';send.rel='noopener';
$('.sws').innerHTML=CO.map(([n,c])=>`<button type="button" aria-label="${n}" title="${n}" style="--c:${c}" data-v="${n}"></button>`).join('');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),mixc=(h,t,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+parseInt(t.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
/* השם הוא הכותרת, והגודל מתאים את עצמו לאורך */
const fit=n=>Math.min(1,4.700/Math.max(...n.split(" ").map(w=>[...w].length)),n.length>11?.8:1);
function link(){const n=inp.value.trim();send.href=`https://wa.me/${WA}?text=${encodeURIComponent(`היי לביא, הרכבתי אתר אצלך. מה שצריך: ${Z[pk.biz].w}${n?`, בשם ${n}`:''}. צבע ${pk.col}, סגנון ${pk.sty}. אשמח לדבר.`)}`}
function render(anim){const z=Z[pk.biz],s=ST.indexOf(pk.sty),n=inp.value.trim()||EM,C=CO.find(c=>c[0]===pk.col)[1],l=mixc(C,'#ffffff',.82),dk=mixc(C,'#05060d',.45);
 const c=s===0?['#ffffff','#17151a',C,'#ffffff',mixc(C,'#ffffff',.92)]:s===1?[C,'#ffffff','#ffffff',dk,mixc(C,'#ffffff',.88)]:[mixc(C,'#0b0b10',.86),'#f6efe2','#e2c48d','#17151a','#fff'],A=s===1?[dk,mixc(C,'#ffffff',.3),mixc(C,'#05060d',.7)]:s===2?['#e2c48d',mixc(C,'#0b0b10',.55),'#a98545']:[C,l,dk];
 scr.forEach((r,q)=>{const p=document.createElement('div');p.className='pg s'+s;p.style.cssText=c.map((v,i)=>`--p${i+1}:${v}`).join(';')+';'+A.map((v,i)=>`--a${i+1}:${v}`).join(';')+`;--ft:${fit(n)}`;
  p.innerHTML=`<div class="mv"><div class="tp"><span class="bn">${esc(n)}</span><u>${z.c}</u></div><div class="wd"><strong class="bn">${esc(n)}</strong><small>${z.s}</small><span class="ct">${z.c}</span></div><div class="im">${AR[pk.biz]}</div><div class="v2"><b>${z.q[0]}</b><div>${z.q[1].map((a,i)=>`<i>${PT[i]}<em>${a}</em></i>`).join('')}</div></div></div>`;
  const old=$$('.pg',r);r.append(p);if(!anim||RM){old.forEach(o=>o.remove());return}
  gsap.fromTo(p,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:.75,delay:q*.12,ease:'power3.inOut',onComplete(){old.forEach(o=>o.remove());p.style.clipPath=''}});
  gsap.from($$('strong,small,.ct',p),{y:40,opacity:0,duration:.7,stagger:.08,delay:.35+q*.12,ease:'power3.out',clearProps:'all'});gsap.from($('.art',p),{scale:.7,opacity:0,duration:1,delay:.3+q*.12,ease:'back.out(1.5)',clearProps:'all'});
  const y=r.clientHeight;gsap.timeline({delay:3+q*.25}).to($('.mv',p),{y:-y,duration:1.5,ease:'power2.inOut'}).from($$('.v2 i',p),{y:60,opacity:0,scale:.85,duration:.7,stagger:.1,ease:'back.out(1.6)'},'-=.7').to($('.mv',p),{y:0,duration:1.3,ease:'power2.inOut',clearProps:'transform'},'+=2.2')});link()}
const mark=()=>{$$('#build .chips button').forEach(b=>{b.type='button';b.setAttribute('aria-pressed',b.textContent===pk[b.parentNode.dataset.k])});$$('.sws button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===pk.col))};mark();
let auto=null;$$('#build [data-k]').forEach(c=>c.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=c.dataset.k,v=b.dataset.v||b.textContent;auto&&auto.kill();if(pk[k]===v)return;pk[k]=v;mark();render(true)}));
inp.addEventListener('input',()=>{const n=inp.value.trim()||EM;$$('.pvw .bn').forEach(b=>b.textContent=n);$$('.pvw .pg').forEach(p=>p.style.setProperty('--ft',fit(n)));link()});
render(false);
/* ההרכבה מציגה את עצמה פעם אחת, עד שנוגעים */
const press=(k,v)=>{pk[k]=v;mark();render(true)};
if(!RM){const bo=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;bo.disconnect();auto=gsap.timeline().call(()=>press('sty','נועז'),null,1.6).call(()=>{pk.col='אדום';press('biz','חנות')},null,4.2).call(()=>{pk.col='טורקיז';pk.sty='יוקרתי';press('biz','אתר אישי')},null,6.8)},{threshold:.6});bo.observe($('.pv'));inp.addEventListener('focus',()=>auto&&auto.kill())}

/* אור שעוקב אחרי הסמן, והטיה של התצוגה */
if(matchMedia('(hover:hover)').matches&&!RM){tiles.forEach(t=>t.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-r.left+'px');t.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true}));
 const w=$('.pvw'),rx=gsap.quickTo(w,'rotationX',{duration:.9,ease:'power3'}),ry=gsap.quickTo(w,'rotationY',{duration:.9,ease:'power3'}),px=gsap.quickTo('.ph','x',{duration:.9,ease:'power3'});gsap.set(w,{transformPerspective:1500});
 $('#build').addEventListener('pointermove',e=>{const a=e.clientX/innerWidth-.5,b=e.clientY/innerHeight-.5;rx(-b*7);ry(a*10);px(a*26)},{passive:true})}
const fb=$('footer b');fb.setAttribute('aria-label','לביא');fb.innerHTML=[...'לביא'].map((c,i)=>`<i aria-hidden="true" style="--i:${i}">${c}</i>`).join('');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){fb.classList.add('on');o.disconnect()}},{threshold:.35}).observe(fb);
}
