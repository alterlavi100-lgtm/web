/* ---------- motion ---------- */
let lenis=null;
if(G&&fine&&scrolls&&window.Lenis){lenis=new Lenis({lerp:.11});G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0);if(window.ScrollTrigger)lenis.on('scroll',ScrollTrigger.update);
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis.scrollTo(t,{offset:-80,duration:1.2})})}

/* belt: runs by itself, faster with the scroll */
{const belt=$('#belt'),tr=$('#beltTr');let w=0,x=0,vis=true,vel=0,ly=scrollY;
 const measure=()=>{w=tr.scrollWidth/2};measure();addEventListener('resize',measure);document.fonts&&document.fonts.ready.then(measure);
 new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(belt);
 addEventListener('scroll',()=>{const d=scrollY-ly;ly=scrollY;vel=Math.max(-40,Math.min(40,vel+d*.3))},{passive:true});
 if(G&&!reduce)G.ticker.add((t,dt)=>{if(!vis||!w)return;vel*=.9;x=(x+.05*dt+Math.abs(vel)*.35)%w;tr.style.transform=`translate3d(${x}px,0,0)`})}

if(G){
 const S=window.SplitText;
 /* hero entrance: words rise, then the filed report swings into place and the refund rolls up */
 const tl=G.timeline({defaults:{ease:'expo.out'},delay:.1});
 G.set('#chart i',{scaleY:0});G.set('#doc .rw',{autoAlpha:0,x:-16});
 tl.from('.hpill',{y:14,autoAlpha:0,duration:.6})
  .from('#h1 .w',{yPercent:105,autoAlpha:0,duration:.9,stagger:.07},.05)
  .from('#hsub',{y:16,autoAlpha:0,duration:.8},.35)
  .from('#hcta>*',{y:16,autoAlpha:0,duration:.7,stagger:.1},.45)
  .call(()=>{const b=$('#hcta .bub3');b&&b.classList.add('seen')},null,1.6)
  .from('#trust li',{y:10,autoAlpha:0,duration:.6,stagger:.06},.6)
  .from('#doc',{y:60,rotateY:-30,autoAlpha:0,duration:1.3},.3)
  .to('#chart i',{scaleY:1,duration:.9,stagger:.04,ease:'power3.out'},.8)
  .to('#doc .rw',{autoAlpha:1,x:0,duration:.6,stagger:.15},1.1)
  .from('#doc .tot2',{scale:.9,autoAlpha:0,duration:.8,ease:'back.out(1.6)'},1.5)
  .from('#ntf',{y:30,autoAlpha:0,scale:.95,duration:.9},1.5)
  .from('#belt',{autoAlpha:0,duration:.8},.9);
 G.to('#ntf',{y:'-=8',duration:3,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2.4});
 /* the file card keeps living: it floats and turns a little, a light scans it, the chart moves,
    rows get ticked off one after another and a new message arrives now and then */
 {const doc=$('#doc');
  G.to(doc,{y:-12,duration:3.4,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2});
  G.to(doc,{rotationZ:-1.2,duration:5,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2.5});
  G.to('#doc .scan i',{top:'110%',duration:2.6,ease:'power1.inOut',repeat:-1,repeatDelay:3.5,delay:3});
  const bars=$$('#chart i');let live=true;
  new IntersectionObserver(([en])=>live=en.isIntersecting).observe(doc);
  setInterval(()=>{if(!live)return;bars.forEach((b,k)=>{const base=[38,46,41,58,52,64,49,70,61,74,66,88][k];G.to(b,{height:Math.max(18,Math.min(96,base+(Math.random()-.5)*22))+'%',duration:1.2,ease:'power3.inOut'})})},2600);
  const rows=$$('#doc .rw');let r=0;
  setInterval(()=>{if(!live)return;const row=rows[r%rows.length];r++;row.classList.remove('flash');void row.offsetWidth;row.classList.add('flash');
   const ok=row.querySelector('.ok');G.fromTo(ok,{scale:.6,autoAlpha:0},{scale:1,autoAlpha:1,duration:.6,ease:'back.out(2.4)'});
   const ic=row.querySelector('.ic');G.fromTo(ic,{scale:0,rotate:-90},{scale:1,rotate:0,duration:.6,ease:'back.out(2)'})},2200);
  const cnt=$('#doc .rw:nth-child(3) span');let n=14;
  setInterval(()=>{if(!live)return;n=n>=19?14:n+1;cnt.lastChild.textContent=n+' קבלות מהחודש'},4400);
  const msgs=['קיבלתי את הקבלות של החודש. הכל נרשם, נדבר לפני ה־15.','דוח המע״מ הוגש. העתק נשלח אלייך למייל.','שמתי לב שמגיע לך החזר על הרכב. נדבר מחר?','תזכורת: מקדמות עד ה־15. הכל מוכן מצדנו.'];let mi=0;
  const nt=$('#ntf'),txt=nt.querySelector('span:last-child');
  setInterval(()=>{if(!live)return;mi=(mi+1)%msgs.length;G.timeline().to(nt,{y:20,autoAlpha:0,duration:.35,ease:'power2.in'}).call(()=>{txt.lastChild.textContent=msgs[mi]}).to(nt,{y:0,autoAlpha:1,duration:.6,ease:'back.out(1.6)'})},6500);}
 if(fine){const d=$('#doc'),rx=G.quickTo(d,'rotateY',{duration:1,ease:'power3'}),ry=G.quickTo(d,'rotateX',{duration:1,ease:'power3'});
  $('.hero').addEventListener('pointermove',e=>{rx(-10+(e.clientX/innerWidth-.5)*10);ry(4-(e.clientY/innerHeight-.5)*6)});
  $('.hero').addEventListener('pointerleave',()=>{rx(-10);ry(4)})}

 /* section headings: words rise in */
 $$('.split').forEach(h=>{if(h.closest('#top'))return;const sp=S?S.create(h,{type:'words',wordsClass:'sw'}):null;const els=sp?sp.words:[h];
  G.set(els,{yPercent:100,autoAlpha:0});const k=h.parentElement.querySelector('.kick');if(k)G.set(k,{autoAlpha:0,y:10});
  onSeen(h,()=>{G.to(els,{yPercent:0,autoAlpha:1,duration:.9,stagger:.05,ease:'expo.out'});if(k)G.to(k,{autoAlpha:1,y:0,duration:.6})})});

 /* cards and rows rise in groups */
 const group=(sel,from={y:40})=>{const els=$$(sel);G.set(els,{autoAlpha:0,...from});let q=[],t=0;
  els.forEach(el=>onSeen(el,()=>{q.push(el);clearTimeout(t);t=setTimeout(()=>{G.to(q,{autoAlpha:1,y:0,x:0,rotate:0,scale:1,duration:1,stagger:.08,ease:'expo.out',clearProps:'transform'});q=[]},40)}))};
 group('.dc',{x:-50});group('.pc',{y:40});group('details',{y:24});group('.nc',{y:40});group('.tm',{y:40});group('.big2 a',{x:-30});group('.info li',{y:16});
 G.set('.npanel,.bpanel,.pcard,.rcard',{clipPath:'inset(6% 4% 6% 4% round 60px)'});$$('.npanel,.bpanel,.pcard,.rcard').forEach(p=>onSeen(p,()=>G.to(p,{clipPath:'inset(0% 0% 0% 0% round 36px)',duration:1.3,ease:'expo.out'})));

 $$('.pc .a b').forEach(b=>{b.style.background='linear-gradient(transparent 62%,rgb(255 200 61/.75) 0) no-repeat right/0% 100%';b.style.backgroundPosition='right bottom';b.style.backgroundSize='0% 100%'});
 $$('.pc').forEach(c=>onSeen(c,()=>G.to(c.querySelector('.a b'),{backgroundSize:'100% 100%',duration:.9,delay:1,ease:'power2.inOut'})));



 /* whatsapp phone: messages arrive one by one */

 /* footer word */
 if(S){const ch=S.create('#bigl',{type:'chars'}).chars;G.set(ch,{yPercent:100});onSeen($('#bigl'),()=>G.to(ch,{yPercent:0,duration:1.1,stagger:.06,ease:'expo.out'}))}

 /* stretched frame: undo anything bound to scrolling */
 const unscroll=()=>{if(!window.ScrollTrigger||pageScrolls()||!ScrollTrigger.getAll().length)return;ScrollTrigger.getAll().forEach(t=>{const an=t.animation;t.kill(true);an&&an.progress(1)});window.howFlat&&window.howFlat()};
 {let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(unscroll,250)});setTimeout(unscroll,1500)}
}

/* Motion (motion.dev): springs under the finger and the cursor */
{const M=window.Motion;
 if(M&&M.animate){
  const spring=(el,to,o)=>{const from=parseFloat(el.style.scale||1);M.animate(isNaN(from)?1:from,to,{type:'spring',stiffness:520,damping:22,...o,onUpdate:v=>el.style.scale=v})};
  if(M.press&&!reduce)M.press('.btn,.bub3,.tel3,.chip,.tab,.sv,.dc .rem,.seg button,.stepper button,summary,.nc,.fab,.qa button,.big2 a,.nctl button',el=>{spring(el,.95,{stiffness:700,damping:35});return()=>spring(el,1,{stiffness:420,damping:12})});
  if(fine&&!reduce){
   /* magnetic buttons */
   $$('.btn,.fab,.bub3').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();M.animate(b,{x:(e.clientX-r.left-r.width/2)*.2,y:(e.clientY-r.top-r.height/2)*.3},{type:'spring',stiffness:300,damping:18})});
    b.addEventListener('pointerleave',()=>M.animate(b,{x:0,y:0},{type:'spring',stiffness:220,damping:10}))});
   /* tilt for the featured card and the quote */
   $$('.quote').forEach(c=>{c.style.transformStyle='preserve-3d';c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    M.animate(c,{rotateY:px*6,rotateX:-py*6,transformPerspective:1000},{type:'spring',stiffness:200,damping:20})});c.addEventListener('pointerleave',()=>M.animate(c,{rotateY:0,rotateX:0},{type:'spring',stiffness:150,damping:12}))});
   /* footer letters lean away from the cursor */
   const bl=$('#bigl');bl.addEventListener('pointermove',e=>bl.querySelectorAll('div').forEach(c=>{const r=c.getBoundingClientRect(),dx=r.left+r.width/2-e.clientX,d=Math.abs(dx),f=Math.max(0,1-d/300);M.animate(c,{y:-f*30,rotate:dx/30*f*5},{type:'spring',stiffness:260,damping:14})}));
   bl.addEventListener('pointerleave',()=>bl.querySelectorAll('div').forEach(c=>M.animate(c,{y:0,rotate:0},{type:'spring',stiffness:200,damping:10})));
  }
 }}
