{
const $=(s,r=document)=>r.querySelector(s),RM=window.LV.RM,sky=$('#sky'),c=$('canvas',sky),x=c.getContext('2d'),box=$('.kts',sky);
/* כל אתר הוא עפיפון: מיקום במסך רחב ובטלפון, גודל, והקצב שלו */
const K=[['aluma',.12,.21,.95,0],['kivun',.885,.19,.92,1.7],['engel',.15,.56,.84,3.1],['momentum',.86,.56,.9,4.4],['helio',.5,.735,.7,5.6]],KM=[['aluma',.26,.655,.95,0],['kivun',.76,.635,.92,1.7],['engel',.5,.79,.92,3.1]];
let W=0,H=0,R=1,mob=false,ks=[],stars=[],wind=0,tw=0,mx=.5,on=false,last=0,enter=RM?1:0;
const size=()=>{const nm=innerWidth<=900;W=sky.clientWidth;H=sky.clientHeight;R=Math.min(devicePixelRatio||1,1.5);c.width=W*R;c.height=H*R;const kw=nm?Math.min(W*.37,170):Math.min(W*.175,H*.3);
 if(nm!==mob||!ks.length){mob=nm;box.innerHTML='';ks=(mob?KM:K).map(([id,px,py,s,p])=>{const e=document.createElement('div');e.className='kt';e.innerHTML=`<img src="v/${id}.webp" alt="" loading="lazy">`;box.append(e);return{e,px,py,s,p,vx:0,x:0,y:0}})}
 ks.forEach(k=>{k.w=kw*k.s;k.h=k.w*.625;k.e.style.width=k.w+'px';k.e.style.height=k.h+'px'});
 stars=[...Array(mob?46:110)].map(()=>({x:Math.random()*W,y:Math.pow(Math.random(),1.6)*H*.42,r:.5+Math.random()*1.4,p:Math.random()*6}));draw(0)};
const draw=t=>{x.setTransform(R,0,0,R,0,0);x.clearRect(0,0,W,H);for(const s of stars){x.globalAlpha=(1-s.y/(H*.44))*(.45+.55*Math.sin(t*1.3+s.p)**2);x.fillStyle='#fff';x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()}x.globalAlpha=1;
 const hx=W*.5,hy=H*1.02;ks.forEach((k,i)=>{const e=1-Math.pow(1-Math.min(1,Math.max(0,enter*1.7-i*.17)),3),sw=Math.sin(t*.75+k.p),sv=Math.cos(t*1.05+k.p*1.3);const X=k.px*W+sw*W*.012+wind*W*.013,Y=H*1.15+(k.py*H-H*1.15)*e+sv*H*.012-Math.abs(wind)*10,a=(k.px-.5)*13+sw*4+wind*9;
  k.e.style.transform=`translate3d(${X-k.w/2}px,${Y-k.h/2}px,0) rotate(${a}deg)`;const q=a*Math.PI/180,bx=X-Math.sin(q)*k.h*.5,by=Y+Math.cos(q)*k.h*.5;
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.3;x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo((bx+hx)/2+(k.px<.5?-1:1)*W*.05-wind*W*.06,(by+hy)/2+H*.09,hx,hy);x.stroke();
  /* זנב עם סרטים */
  const TL=mob?4:5,st=k.h*.24;let ax=bx+(k.px<.5?-1:1)*k.w*.24*Math.cos(q),ay=by+(k.px<.5?-1:1)*k.w*.24*Math.sin(q),pr=[[ax,ay]];for(let n=1;n<=TL;n++){ax+=Math.sin(t*2.1+k.p-n*.75)*st*.42-wind*st*.8;ay+=st;pr.push([ax,ay])}x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();pr.forEach((p,n)=>n?x.lineTo(...p):x.moveTo(...p));x.stroke();
  pr.slice(1).forEach(([u,v],n)=>{const z=st*.3,r=Math.sin(t*2.1+k.p-n*.75)*.5;x.save();x.translate(u,v);x.rotate(r);x.fillStyle=n%2?'#fff':'#ee3759';x.beginPath();x.moveTo(0,0);x.lineTo(-z*1.3,-z*.7);x.lineTo(-z*1.3,z*.7);x.closePath();x.moveTo(0,0);x.lineTo(z*1.3,-z*.7);x.lineTo(z*1.3,z*.7);x.closePath();x.fill();x.restore()})})};
const loop=n=>{if(!on)return;const d=Math.min(50,n-last)/1000;last=n;enter=Math.min(1,enter+d/2.1);tw*=.985;wind+=(tw-wind)*Math.min(1,d*3);draw(n/1000);requestAnimationFrame(loop)};
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on&&!RM){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)on=false},{threshold:.12}).observe(sky);
new ResizeObserver(size).observe(sky);size();
sky.addEventListener('pointermove',e=>{const v=e.clientX/innerWidth;tw=Math.max(-1,Math.min(1,tw+(v-mx)*5));mx=v},{passive:true});
/* לחיצה בשמיים משגרת מטוס נייר */
const plane=(X,Y,dir)=>{const p=document.createElementNS('http://www.w3.org/2000/svg','svg');p.setAttribute('viewBox','0 0 60 44');p.setAttribute('class','pln');p.innerHTML='<path d="M2 20 58 2 40 40 26 28Z" fill="#fff"/><path d="M58 2 26 28 24 42 32 33Z" fill="#a6c1e9"/><path d="M58 2 26 28 2 20Z" fill="#eef2fb"/>';sky.append(p);
 gsap.timeline({onComplete:()=>p.remove()}).set(p,{x:X-29,y:Y-22,scaleX:dir,rotation:0,scale:.4}).to(p,{scale:1,scaleX:dir,duration:.3}).to(p,{x:X+dir*W*.75,duration:3.1,ease:'power1.in'},0).to(p,{y:Y+26,duration:.75,ease:'sine.inOut'},0).to(p,{y:-80,duration:2.3,ease:'power2.in'},.75).to(p,{rotation:dir*-26,duration:1.4,ease:'sine.inOut'},.6)};
sky.addEventListener('click',e=>{if(RM||e.target.closest('a'))return;const r=sky.getBoundingClientRect();plane(e.clientX-r.left,e.clientY-r.top,e.clientX<innerWidth/2?1:-1)});
if(!RM)setInterval(()=>{if(on){const l=Math.random()<.5;plane(W*(l?.06:.94),H*.72,l?1:-1)}},7000);
}
