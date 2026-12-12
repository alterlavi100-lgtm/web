/* hero background: a living ledger.
   Faint ledger columns (date, reference, debit, credit, balance) scroll slowly upward like books under review.
   A soft lamp (the cursor, or an automatic sweep on phones) brings the figures under it into focus.
   Across it, the year's balance line draws itself in, and a point keeps travelling along it. */
(()=>{
 const host=$('.hbg');if(!host)return;
 const cv=document.createElement('canvas');cv.className='ledger';host.appendChild(cv);
 const ctx=cv.getContext('2d');
 const DPR=Math.min(devicePixelRatio||1,small?1.5:1.75);
 const COLS=[['תאריך',78],['אסמכתא',84],['חובה',112],['זכות',112],['יתרה',124]];
 const ROW=small?30:34,HEAD=64;
 let W=0,H=0,dim=null,lit=null,spot=null,curve=[],tileH=0,t0=performance.now(),drawP=reduce?1:0,raf=0,vis=true;
 let mx=-1e4,my=-1e4,lastMove=0;
 // stable pseudo random numbers so the ledger looks the same each time
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const money=v=>v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
 function ledgerLayer(alphaText,alphaRule,hiColor){
  const c=document.createElement('canvas');c.width=W*DPR;c.height=tileH*DPR;const g=c.getContext('2d');g.scale(DPR,DPR);
  seed=7;g.textBaseline='middle';
  // columns repeat across the width, laid out right to left like a Hebrew ledger
  let x=W,ci=0;const cols=[];while(x>0){const [n,w]=COLS[ci%COLS.length];cols.push([x-w,w,ci%COLS.length]);x-=w;ci++}
  g.strokeStyle=`rgba(201,208,242,${alphaRule})`;g.lineWidth=1;
  cols.forEach(([cx,w,k])=>{g.beginPath();g.moveTo(cx+.5,0);g.lineTo(cx+.5,tileH);g.stroke();
   if(k===0){g.strokeStyle=`rgba(255,90,60,${alphaRule*1.6})`;g.beginPath();g.moveTo(cx+w-3.5,0);g.lineTo(cx+w-3.5,tileH);g.stroke();g.strokeStyle=`rgba(201,208,242,${alphaRule})`}});
  const rows=Math.round(tileH/ROW);let bal=48200;
  for(let r=0;r<rows;r++){const y=r*ROW;g.strokeStyle=`rgba(201,208,242,${alphaRule*.7})`;g.beginPath();g.moveTo(0,y+.5);g.lineTo(W,y+.5);g.stroke();
   const day=1+Math.floor(r*.9)%28,mon=1+Math.floor(r/10)%12;const deb=rnd()<.45?Math.round(rnd()*4800+120):0,cre=deb?0:Math.round(rnd()*6200+300);bal+=cre-deb;
   const big=deb>3800||cre>5600;
   cols.forEach(([cx,w,k])=>{let s='';
    if(k===0)s=String(day).padStart(2,'0')+'.'+String(mon).padStart(2,'0');else if(k===1)s='#'+(1040+r*3+Math.floor(cx)%7);
    else if(k===2)s=deb?money(deb):'';else if(k===3)s=cre?money(cre):'';else s=money(bal);
    if(!s)return;g.font=`${k===4?600:500} ${small?12:13.5}px Rubik, system-ui, sans-serif`;
    g.fillStyle=(big&&(k===2||k===3))||(k===4&&r%9===4)?hiColor:`rgba(225,230,250,${alphaText})`;
    g.textAlign='left';g.fillText(s,cx+10,y+ROW/2+1)})}
  return c}
 function build(){
  const r=host.getBoundingClientRect();W=Math.max(320,Math.round(r.width));H=Math.max(300,Math.round(r.height));
  cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';
  tileH=Math.ceil((H+ROW*4)/ROW)*ROW;
  dim=ledgerLayer(small?.13:.16,small?.08:.1,'rgba(255,200,61,.34)');
  lit=ledgerLayer(.95,.3,'rgba(255,200,61,1)');
  const R=small?150:230;spot=document.createElement('canvas');spot.width=spot.height=R*2*DPR;spot.R=R;
  // the year's balance: twelve points, rising with a dip, eased into a smooth line
  const P=[.62,.58,.6,.5,.54,.44,.47,.38,.41,.3,.33,.22];const top=small?.62:.74,bh=small?.22:.26;
  curve=P.map((v,i)=>[W*(1-(i/(P.length-1))*.94-.03),H*(top+v*bh)]);}
 function curvePt(u){const n=curve.length-1,f=Math.min(n-1e-6,Math.max(0,u*n)),i=Math.floor(f),t=f-i;
  const p0=curve[Math.max(0,i-1)],p1=curve[i],p2=curve[i+1],p3=curve[Math.min(n,i+2)];
  const c=(a,b,c2,d)=>.5*((2*b)+(-a+c2)*t+(2*a-5*b+4*c2-d)*t*t+(-a+3*b-3*c2+d)*t*t*t);
  return [c(p0[0],p1[0],p2[0],p3[0]),c(p0[1],p1[1],p2[1],p3[1])]}
 function drawCurve(p){const N=160,end=Math.max(1,Math.floor(N*p));if(p<=0)return;
  // area under the line
  ctx.beginPath();let first=curvePt(0);ctx.moveTo(first[0],first[1]);for(let k=1;k<=end;k++){const q=curvePt(k/N);ctx.lineTo(q[0],q[1])}
  const last=curvePt(end/N);
  ctx.save();ctx.lineTo(last[0],H);ctx.lineTo(first[0],H);ctx.closePath();
  const gr=ctx.createLinearGradient(0,H*.25,0,H);gr.addColorStop(0,'rgba(255,200,61,.22)');gr.addColorStop(1,'rgba(255,200,61,0)');ctx.fillStyle=gr;ctx.fill();ctx.restore();
  // the line
  ctx.beginPath();ctx.moveTo(first[0],first[1]);for(let k=1;k<=end;k++){const q=curvePt(k/N);ctx.lineTo(q[0],q[1])}
  ctx.lineWidth=3;ctx.strokeStyle='rgba(255,200,61,1)';ctx.shadowColor='rgba(255,200,61,.6)';ctx.shadowBlur=14;ctx.stroke();ctx.shadowBlur=0;
  // month ticks
  curve.forEach((q,i)=>{if(i/(curve.length-1)>p)return;ctx.beginPath();ctx.arc(q[0],q[1],i===curve.length-1?4.5:2.6,0,7);ctx.fillStyle=i===curve.length-1?'#FFC83D':'rgba(255,200,61,.7)';ctx.fill()})
  return last}
 function frame(now){raf=0;if(!vis)return;
  const t=(now-t0)/1000;ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
  const off=reduce?0:(t*9)%tileH;
  // dim ledger, scrolling upward, faded toward the text side
  const yS=-off;ctx.globalAlpha=1;
  ctx.drawImage(dim,0,0,dim.width,dim.height,0,yS,W,tileH);ctx.drawImage(dim,0,0,dim.width,dim.height,0,yS+tileH,W,tileH);
  // header row of the ledger
  {const hg=ctx.createLinearGradient(0,0,0,HEAD+60);hg.addColorStop(0,'rgba(19,40,90,1)');hg.addColorStop(1,'rgba(19,40,90,0)');ctx.fillStyle=hg;ctx.fillRect(0,0,W,HEAD+60)}
  // lamp: the cursor on desktop, an automatic sweep along the balance line otherwise
  const idle=now-lastMove>2600;let lx=mx,ly=my;
  const u=reduce?.85:((t*.05)%1);const tp=curvePt(drawP<1?Math.min(u,drawP):u);
  if(idle||!fine){lx=tp[0];ly=tp[1]}
  const R=spot.R,sg=spot.getContext('2d');sg.setTransform(DPR,0,0,DPR,0,0);sg.clearRect(0,0,R*2,R*2);sg.globalCompositeOperation='source-over';
  sg.drawImage(lit,0,0,lit.width,lit.height,R-lx,R-ly+yS,W,tileH);sg.drawImage(lit,0,0,lit.width,lit.height,R-lx,R-ly+yS+tileH,W,tileH);
  sg.globalCompositeOperation='destination-in';const rg=sg.createRadialGradient(R,R,0,R,R,R);rg.addColorStop(0,'rgba(0,0,0,1)');rg.addColorStop(.55,'rgba(0,0,0,.45)');rg.addColorStop(1,'rgba(0,0,0,0)');sg.fillStyle=rg;sg.fillRect(0,0,R*2,R*2);
  // keep the lamp soft where the headline sits
  const textSide=small?.55:(lx>W*.5?.5:1);ctx.globalAlpha=textSide;ctx.drawImage(spot,0,0,spot.width,spot.height,lx-R,ly-R,R*2,R*2);ctx.globalAlpha=1;
  // the balance line and its travelling point
  if(drawP<1)drawP=Math.min(1,drawP+.006);
  drawCurve(drawP);
  if(!reduce){ctx.beginPath();ctx.arc(tp[0],tp[1],5,0,7);ctx.fillStyle='#fff';ctx.shadowColor='rgba(255,200,61,.9)';ctx.shadowBlur=18;ctx.fill();ctx.shadowBlur=0;
   ctx.beginPath();ctx.arc(tp[0],tp[1],11+Math.sin(t*4)*3,0,7);ctx.strokeStyle='rgba(255,200,61,.35)';ctx.lineWidth=1.5;ctx.stroke()}
  // soft vignette so edges stay calm
  const vg=ctx.createRadialGradient(W*.3,H*.45,Math.min(W,H)*.2,W*.5,H*.5,Math.max(W,H)*.8);vg.addColorStop(0,'rgba(19,40,90,0)');vg.addColorStop(1,'rgba(19,40,90,.55)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(!small){const tg=ctx.createLinearGradient(W,0,W*.35,0);tg.addColorStop(0,'rgba(19,40,90,.55)');tg.addColorStop(1,'rgba(19,40,90,0)');ctx.fillStyle=tg;ctx.fillRect(0,0,W,H)}else{ctx.fillStyle='rgba(19,40,90,.35)';ctx.fillRect(0,0,W,H*.6)}
  if(!reduce)raf=requestAnimationFrame(frame)}
 const start=()=>{if(!raf)raf=requestAnimationFrame(frame)};
 build();(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{build();start()});start();
 let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();start()},200)});
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)start()}).observe(host);
 document.addEventListener('visibilitychange',()=>{vis=!document.hidden;if(vis)start()});
 if(fine)$('.hero').addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;lastMove=performance.now()},{passive:true});
})();
