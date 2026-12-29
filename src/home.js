{
const $=(s,r=document)=>r.querySelector(s),{RM,TOUCH,home}=window.LV,LV=window.LV,hero=$('#hero'),h1=$('#hero h1'),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
let W=innerWidth,H=hero.offsetHeight,vis=true,mx=W*.5,my=H*.4;
new IntersectionObserver(e=>{vis=e[0].intersectionRatio>.12;vis&&wake()},{threshold:[0,.12,.3]}).observe(hero);

/* ---------- רקע של צבע חי ---------- */
const cv=document.createElement('canvas'),g=!RM&&cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});let draw=null,P0=[0,0,-9],P1=[0,0,-9],px=.5,py=.4,pw=0;const T0=performance.now(),now=()=>(performance.now()-T0)/1000;
const pulse=(x,y)=>{P1=P0;P0=[x/W,y/H,now()];wake()};
if(g){cv.className='silk';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
 const F=`precision highp float;uniform vec2 z;uniform float t,w;uniform vec2 m;uniform vec3 a,b;
 float wv(vec3 q,vec2 p,vec2 as){float d=t-q.z;if(d<0.||d>2.6)return 0.;float l=length((p-q.xy)*as),k=l-d*.95;return sin(k*22.)*exp(-k*k*34.)*exp(-d*1.5);}
 void main(){vec2 u=gl_FragCoord.xy/z;u.y=1.-u.y;vec2 as=vec2(z.x/z.y,1.);float wide=smoothstep(.8,1.3,as.x);vec2 p=u*as;float r=wv(a,u,as)+wv(b,u,as);vec2 md=(u-m)*as;float g0=exp(-dot(md,md)*9.)*w;
 p+=md*g0*.55+r*.09;vec2 q=p*mix(1.9,1.25,wide);float s=t*.16;
 for(int i=0;i<4;i++){float j=float(i)+1.;q+=vec2(sin(q.y*1.6*j*.62+s*1.3+j*1.7),cos(q.x*1.5*j*.6-s*1.1+j*2.3))*.55/j*1.1;}
 float A=sin(q.x*1.35+s)*.5+.5,B=sin(q.y*1.55-s*.8+1.7)*.5+.5,C=sin((q.x+q.y)*1.1+s*.6+3.)*.5+.5;C=clamp(C*.75+(u.x-.42)*1.05,0.,1.);B=clamp(B-(u.x-.45)*.75,0.,1.);
 vec3 white=vec3(.985,.99,1.),sky=vec3(.50,.70,1.),blue=vec3(.20,.40,.93),coral=vec3(.96,.29,.42),pink=vec3(1.,.70,.77);
 vec3 c=mix(sky,pink,smoothstep(.25,.8,A));c=mix(c,blue,smoothstep(.52,.95,B)*.9);c=mix(c,coral,smoothstep(.62,.98,C)*.85*smoothstep(.95,.3,B));
 float f=sin(q.x*3.1+q.y*2.3+s*2.);c+=pow(max(0.,f),6.)*.13;
 /* אזור הכיתוב נשאר בהיר */
 float k=mix(1.-smoothstep(.30,.60,u.y+.05*sin(p.x*3.+s*3.)),1.-smoothstep(.30,.74,length((u-vec2(.5,.27))*vec2(.92,1.15))),wide);
 c=mix(c,white,clamp(k*.93,0.,.93));c=mix(c,white,(1.-smoothstep(0.,.13,u.y))*.55);
 c+=max(0.,r)*vec3(.42,.36,.32);c-=max(0.,-r)*vec3(.05,.20,.14);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}`;
 const mk=(y,s)=>{const o=g.createShader(y);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.log(g.getShaderInfoLog(o));return o},P=g.createProgram();g.attachShader(P,mk(g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));g.attachShader(P,mk(g.FRAGMENT_SHADER,F));g.linkProgram(P);g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);const U=Object.fromEntries(['z','t','w','m','a','b'].map(n=>[n,g.getUniformLocation(P,n)]));
 const size=()=>{W=innerWidth;H=hero.offsetHeight;const k=(W<900?.5:.34)*LV.q();cv.width=W*k;cv.height=H*k;g.viewport(0,0,cv.width,cv.height)};size();new ResizeObserver(size).observe(hero);addEventListener('lvq',size);
 draw=()=>{px+=(mx/W-px)*.06;py+=(my/H-py)*.06;pw*=.985;g.uniform2f(U.z,cv.width,cv.height);g.uniform1f(U.t,now());g.uniform1f(U.w,.25+pw);g.uniform2f(U.m,px,py);g.uniform3fv(U.a,P0);g.uniform3fv(U.b,P1);g.drawArrays(g.TRIANGLES,0,3)}}

/* ---------- אותיות על קפיץ ---------- */
h1.setAttribute('aria-label',h1.textContent.trim());const L=[];h1.querySelectorAll('i').forEach(i=>{i.setAttribute('aria-hidden','true');i.innerHTML=[...i.textContent].map(c=>`<span class="lt">${c}</span>`).join('')});
h1.querySelectorAll('.lt').forEach(e=>L.push({e,x:0,y:0,r:0,vx:0,vy:0,vr:0,cx:0,cy:0}));let free=RM;
const meas=()=>{const b=hero.getBoundingClientRect();L.forEach(o=>{const r=o.e.getBoundingClientRect();o.cx=r.left-b.left+r.width/2-o.x;o.cy=r.top-b.top+r.height/2-o.y})};
const kick=(x,y,f,R)=>{if(!free||RM)return;L.forEach(o=>{const a=o.cx+o.x-x,b=o.cy+o.y-y,l=Math.hypot(a,b)+1,k=Math.max(0,1-l/R);if(k){o.vx+=a/l*f*k;o.vy+=b/l*f*k-f*k*.35;o.vr+=(Math.random()-.5)*f*k*.55}})};
const letters=d=>{for(const o of L){if(!TOUCH&&over){const a=o.cx+o.x-mx,b=o.cy+o.y-my,l=Math.hypot(a,b)+1,R=W*.11;if(l<R){const f=(1-l/R)*2600*d;o.vx+=a/l*f;o.vy+=b/l*f}}o.vx+=(-o.x*190-o.vx*9)*d;o.vy+=(-o.y*190-o.vy*9)*d;o.vr+=(-o.r*170-o.vr*8)*d;o.x+=o.vx*d;o.y+=o.vy*d;o.r+=o.vr*d;const m=Math.abs(o.x)+Math.abs(o.y)+Math.abs(o.r);if(m>.05||o.m){o.m=m>.05;o.e.style.transform=o.m?`translate(${o.x.toFixed(2)}px,${o.y.toFixed(2)}px) rotate(${o.r.toFixed(2)}deg)`:''}}};
let over=false;hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;over=true;pw=Math.min(1,pw+.05)},{passive:true});hero.addEventListener('pointerleave',()=>over=false);
hero.addEventListener('pointerdown',e=>{const b=hero.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;if(fin)end();pulse(x,y);meas();kick(x,y,1500,W*(W<900?.55:.26))});
let on=false,last=0,fr=0;const loop=n=>{if(!vis||document.hidden){on=false;return}const d=Math.min(33,n-last)/1000;last=n;(fr^=1)&&draw&&draw();free&&letters(d);requestAnimationFrame(loop)};function wake(){if(on||RM)return;on=true;last=performance.now();requestAnimationFrame(loop)}document.addEventListener('visibilitychange',()=>!document.hidden&&vis&&wake());wake();

/* ---------- האצבע: מעיפה אתרים, ונעצרת ---------- */
const hd=document.createElement('div');hd.className='fing';hd.setAttribute('aria-hidden','true');
hd.innerHTML=`<svg viewBox="0 0 220 380"><defs><linearGradient id="fs" x1="0" x2="1"><stop offset="0" stop-color="#ffd9bd"/><stop offset=".55" stop-color="#f8bd98"/><stop offset="1" stop-color="#e59a74"/></linearGradient><linearGradient id="fc" x1="0" x2="1"><stop offset="0" stop-color="#24367f"/><stop offset="1" stop-color="#0e1847"/></linearGradient></defs>
<path d="M52 268h122l10 112H40Z" fill="url(#fc)"/><rect x="42" y="252" width="140" height="34" rx="14" fill="#fff"/><rect x="42" y="270" width="140" height="16" rx="8" fill="#cfdaf3"/>
<path d="M62 262C44 236 22 214 14 186c-6-20 16-32 30-16l22 28Z" fill="url(#fs)"/><path d="M58 262V34a24 24 0 0 1 48 0v110h66c12 0 16 10 16 22v44c0 22-6 38-16 52Z" fill="url(#fs)"/>
<g fill="url(#fs)"><rect x="104" y="116" width="32" height="76" rx="16"/><rect x="132" y="122" width="30" height="72" rx="15"/><rect x="159" y="132" width="28" height="62" rx="14"/></g><path d="M105 146v40M134 148v38M161 152v34" stroke="#c97b58" stroke-width="3.500" stroke-linecap="round" opacity=".6"/>
<path d="M68 38a14 16 0 0 1 28 0v8a14 10 0 0 1-28 0Z" fill="#fff1e6"/><path d="M66 100q15 6 32 0M66 108q15 6 32 0" stroke="#d58b68" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".7"/></svg>`;
let fin=null;const end=()=>{fin&&fin.kill();fin=null;gsap.to(hd,{opacity:0,duration:.25,onComplete:()=>hd.remove()});home.hold(false)};
const show=()=>{if(RM||fin)return;const G=home.G(),m=W<900,y=G.cy-(m?G.H*.06:0),x=W/2,dx=G.W*(m?.62:.8),st={p:home.get()};home.hold(true);const base=Math.round(st.p),N=7,to=base-((base%N)+N)%N+N*2;hero.append(hd);
 const w=()=>home.set(st.p);gsap.set(hd,{x:x+dx,y:H+60,rotation:-14,scale:1.12,opacity:1});const tl=fin=gsap.timeline({onComplete(){fin=null;hd.remove()}});
 tl.to(hd,{y,duration:.5,ease:'power3.out'}).to(hd,{scale:1,duration:.09});
 [[5,.62],[6,.62]].forEach(([n,t],i)=>{const a=i?base+5:base,l='f'+i;tl.addLabel(l).to(hd,{x:x-dx,rotation:-26,duration:.24,ease:'power2.in'},l).to(st,{p:a+n,duration:t,ease:'power2.out',onUpdate:w},l+'+=.05').to(hd,{scale:1.13,y:y-26,duration:.1},l+'+=.24').to(hd,{x:x+dx,rotation:-10,duration:.27,ease:'power2.inOut'},l+'+=.3').to(hd,{scale:1,y,duration:.08},l+'+=.56')});
 /* השלישית: מתחילה, ואז משהו עוצר אותה */
 tl.addLabel('s').to(hd,{x:x+G.W*.13,rotation:-18,duration:.26,ease:'power1.in'},'s').to(st,{p:to+.24,duration:.3,ease:'none',onUpdate:w},'s').addLabel('z')
 .call(()=>{pulse(x+G.W*.13,y);meas();kick(x,y,m?1500:2100,W*.9)},null,'z').to(st,{p:to,duration:1,ease:'elastic.out(1.1,.34)',onUpdate:w},'z').to(hd,{x:'+=7',duration:.045,yoyo:true,repeat:9,ease:'none'},'z').to(hd,{scale:.93,duration:.1,yoyo:true,repeat:1},'z')
 .call(()=>home.hold(false),null,'z+=1').to(hd,{y:H+90,rotation:4,duration:.7,ease:'power3.in'},'z+=1.25')};
window.LV.flick=()=>{hero.classList.add('fr1');free=true;meas();show()};addEventListener('resize',()=>{W=innerWidth;H=hero.offsetHeight;free&&meas()});
document.fonts&&document.fonts.ready.then(()=>free&&meas());
/* לחיצה על "את האצבע" מפעילה שוב */
h1.querySelectorAll('.l')[1].addEventListener('click',()=>{setTimeout(()=>show(),420)});
if(RM)hero.classList.add('fr1');
}
