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
 G.set('#led li',{autoAlpha:0,y:10});G.set('#doc .tk path',{strokeDashoffset:1});
 tl.from('.hloc',{y:14,autoAlpha:0,duration:.6})
  .from('#h1 .w',{yPercent:105,autoAlpha:0,duration:.9,stagger:.07},.05)
  .from('#hsub',{y:16,autoAlpha:0,duration:.8},.35)
  .from('#hcta>*',{y:16,autoAlpha:0,duration:.7,stagger:.1},.45)
  .call(()=>{const b=$('#hcta .bub3');b&&b.classList.add('seen')},null,1.6)
  .from('#trust li',{y:10,autoAlpha:0,duration:.6,stagger:.06},.6)
  .from('#doc',{y:60,rotateY:-30,autoAlpha:0,duration:1.3},.3)
  .fromTo('#spark .sl',{strokeDashoffset:1},{strokeDashoffset:0,duration:1.4,ease:'power2.inOut'},.9)
  .from('#spark .sa,#spark .sd',{autoAlpha:0,duration:.8},1.8)
  .to('#led li',{autoAlpha:1,y:0,duration:.6,stagger:.14},1.1)
  .to('#doc .tk path',{strokeDashoffset:0,duration:.4,stagger:.16,ease:'power2.out'},1.45)
  .from('#doc .dnext',{autoAlpha:0,y:10,duration:.7},1.6)
  .from('#ntf',{y:30,autoAlpha:0,scale:.95,duration:.9},1.5)
  .from('#belt',{autoAlpha:0,duration:.8},.9);
 G.to('#ntf',{y:'-=8',duration:3,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2.4});
 /* the file card keeps living: it floats a little, and every few seconds a receipt comes in. It is written on
    the last line, ticked off in pencil, and added to the year's total and to the line above */
 {const doc=$('#doc');
  G.to(doc,{y:-10,duration:3.6,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2});
  let live=true;new IntersectionObserver(([en])=>live=en.isIntersecting).observe(doc);
  const R=[['דלק',312],['תוכנת עיצוב',189],['חניה',48],['ארוחת עסקים',264],['ציוד משרדי',137],['הדרכה מקצועית',650],['מחשב נייד',4890],['טלפון ואינטרנט',219]];
  let n=16,ri=0;const row=$('#led .nw'),rn=$('#rcN'),rt=$('#rcT'),tk=row.querySelector('.tk path'),inc=$('#inc'),dot=$('#spark .sd');
  const money=v=>'₪'+Math.round(v).toLocaleString('en-US');
  setInterval(()=>{if(!live||document.hidden)return;const [what,amt]=R[ri++%R.length];n++;
   const o={v:DOC.total};DOC.total+=amt;DOC.v[DOC.v.length-1]+=amt/1000;
   G.timeline().to(row.querySelector('span'),{y:-8,autoAlpha:0,duration:.3,ease:'power2.in'})
    .set(tk,{strokeDashoffset:1})
    .call(()=>{rn.textContent='קבלה '+n;rt.textContent=what+', ₪'+amt.toLocaleString('en-US');row.classList.remove('hit');void row.offsetWidth;row.classList.add('hit')})
    .fromTo(row.querySelector('span'),{y:8},{y:0,autoAlpha:1,duration:.5,ease:'expo.out'})
    .to(tk,{strokeDashoffset:0,duration:.4,ease:'power2.out'},'+=.25')
    .to(o,{v:DOC.total,duration:1,ease:'power2.out',onUpdate:()=>{inc.textContent=money(o.v)}},'<')
    .call(sparkDraw,null,'<')
    .fromTo(dot,{scale:2.2,transformOrigin:'center'},{scale:1,duration:.6,ease:'back.out(2)'},'<');
   if(DOC.total>62000){DOC.total=48920;DOC.v[DOC.v.length-1]=47.53;n=16}},3800);
  const msgs=['קיבלתי את הקבלות של החודש. הכל נרשם, נדבר לפני ה־15.','דוח המע״מ הוגש. העתק נשלח אלייך למייל.','שמתי לב שמגיע לך החזר על הרכב. נדבר מחר?','תזכורת: מקדמות עד ה־15. הכל מוכן מצדנו.'];let mi=0;
  const nt=$('#ntf'),txt=nt.querySelector('span:last-child');
  setInterval(()=>{if(!live)return;mi=(mi+1)%msgs.length;G.timeline().to(nt,{y:20,autoAlpha:0,duration:.35,ease:'power2.in'}).call(()=>{txt.lastChild.textContent=msgs[mi]}).to(nt,{y:0,autoAlpha:1,duration:.6,ease:'back.out(1.6)'})},6500);}
 if(fine){const d=$('#doc'),rx=G.quickTo(d,'rotateY',{duration:1,ease:'power3'}),ry=G.quickTo(d,'rotateX',{duration:1,ease:'power3'});
  $('.hero').addEventListener('pointermove',e=>{rx(-6+(e.clientX/innerWidth-.5)*8);ry(3-(e.clientY/innerHeight-.5)*5)});
  $('.hero').addEventListener('pointerleave',()=>{rx(-6);ry(3)})}

 /* section headings: words rise in */
 $$('.split').forEach(h=>{if(h.closest('#top'))return;const sp=S?S.create(h,{type:'words',wordsClass:'sw'}):null;const els=sp?sp.words:[h];
  G.set(els,{yPercent:100,autoAlpha:0});const k=h.parentElement.querySelector('.kick');if(k)G.set(k,{autoAlpha:0,y:10});
  onSeen(h,()=>{G.to(els,{yPercent:0,autoAlpha:1,duration:.9,stagger:.05,ease:'expo.out'});if(k)G.to(k,{autoAlpha:1,y:0,duration:.6})})});

 /* who we work with: on arrival the fields rise one by one, the marker runs over the chosen one, the stack of
    sheets swings in from the side and fans out, and only then the sheet's own document plays */
 {const nx=$('#nx'),rows=$$('.nrow'),pan=$('#npan'),nm=$('.nrow.on .nm');
  G.set(rows,{autoAlpha:0,y:26});if(nm)G.set(nm,{backgroundSize:'0% 36%'});G.set(pan,{autoAlpha:0,x:-70,rotateY:28,'--fan':0});
  onSeen(nx,()=>{const on=$('.nrow.on .nm'),wide=innerWidth>900;
   G.timeline({defaults:{ease:'expo.out'}})
    .to(rows,{autoAlpha:1,y:0,duration:.8,stagger:.07})
    .to(on,{backgroundSize:'100% 36%',duration:.6,ease:'power2.inOut',clearProps:'backgroundSize'},.45)
    .to(pan,{autoAlpha:1,x:0,rotateY:0,duration:1.2},wide?.2:.5)
    .to(pan,{'--fan':1,duration:.7,ease:'back.out(2)'},'-=.5')
    .call(()=>window.whoReplay&&window.whoReplay(),null,'-=.75')})}

 /* the accountant's sentence: on a page that scrolls, each word lights up as the reader goes down; elsewhere
    the words light up in turn once it is seen. Then her signature is drawn, and the portrait drifts a little */
 {const q=$('#vq'),card=$('.vcard');if(q){
  const sp=S?S.create(q,{type:'words',wordsClass:'vw'}):null;const W=sp?sp.words:[];const sig=$$('.vsig path');
  G.set(sig,{strokeDashoffset:1});
  const signIt=()=>G.to(sig,{strokeDashoffset:0,duration:1.1,stagger:.5,ease:'power1.inOut'});
  if(window.ScrollTrigger&&pageScrolls()){
   G.to(W,{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:q,start:'top 80%',end:'bottom 45%',scrub:.6,onLeave:()=>{}}});
   ScrollTrigger.create({trigger:q,start:'bottom 50%',once:true,onEnter:signIt});
   G.fromTo('.vmono',{yPercent:-10},{yPercent:10,ease:'none',scrollTrigger:{trigger:card,start:'top bottom',end:'bottom top',scrub:true}});
   G.from(card,{y:60,autoAlpha:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:card,start:'top 85%',once:true}})}
  else onSeen(q,()=>{G.to(W,{opacity:1,duration:.4,stagger:.06,ease:'power1.out'});G.delayedCall(W.length*.06+.2,signIt)})}}

 /* hero stickers: they pop in after the title, float, and lean away from the pointer by their depth */
 {const hs=$$('.hs'),hero=$('.hero');G.from(hs,{scale:0,rotate:-30,autoAlpha:0,duration:1,stagger:.12,delay:.9,ease:'back.out(2.2)'});
  hs.forEach((h,i)=>G.to(h,{y:(i%2?1:-1)*12,duration:2.6+i*.4,yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.8}));
  G.from('#ask',{y:24,autoAlpha:0,duration:.9,delay:1.3,ease:'expo.out'});
  if(fine&&!reduce){const mv=hs.map(h=>[G.quickTo(h,'x',{duration:1.2,ease:'power3'}),+h.dataset.depth]);
   hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5;mv.forEach(([qx,dpt])=>qx(-dx*60*dpt))});
   hero.addEventListener('pointerleave',()=>mv.forEach(([qx])=>qx(0)))}}

 /* stickers pop onto the page when their section arrives, then drift a little with the scroll */
 $$('.stk2').forEach(st=>{G.set(st,{scale:0,rotate:-28,autoAlpha:0});
  onSeen(st,()=>G.to(st,{scale:1,rotate:st.classList.contains('sc')?-8:-6,autoAlpha:1,duration:.9,ease:'back.out(2.4)'}));
  if(window.ScrollTrigger&&pageScrolls()&&!st.classList.contains('sc'))G.fromTo(st,{y:24},{y:-24,ease:'none',scrollTrigger:{trigger:st.parentElement,start:'top bottom',end:'bottom top',scrub:true}})});
 /* deadline rings fill to how close each date is; the nearest one keeps a slow pulse */
 $$('.dc').forEach(c=>onSeen(c,()=>c.classList.add('in')));

 /* cards and rows rise in groups */
 const group=(sel,from={y:40})=>{const els=$$(sel);G.set(els,{autoAlpha:0,...from});let q=[],t=0;
  els.forEach(el=>onSeen(el,()=>{q.push(el);clearTimeout(t);t=setTimeout(()=>{G.to(q,{autoAlpha:1,y:0,x:0,rotate:0,scale:1,duration:1,stagger:.08,ease:'expo.out',clearProps:'transform'});q=[]},40)}))};
 group('.dc',{x:-50});group('.pc',{y:40});group('details',{y:24});group('.nc',{y:40});group('.tm',{y:40});group('.big2 a',{x:-30});group('.info li',{y:16});
 G.set('.npanel,.bpanel,.pcard,.rcard',{clipPath:'inset(6% 4% 6% 4% round 60px)'});$$('.npanel,.bpanel,.pcard,.rcard').forEach(p=>onSeen(p,()=>G.to(p,{clipPath:'inset(0% 0% 0% 0% round 36px)',duration:1.3,ease:'expo.out'})));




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
   /* a soft light follows the pointer on cards; the cards lean toward it */
   const SPOT='.pc,.tm,.faq details,.quiz,.dc,.npan,.info li';
   $$(SPOT).forEach(c=>{if(!c.querySelector(':scope>.glow')){const g=document.createElement('i');g.className='glow';g.setAttribute('aria-hidden','true');c.prepend(g);c.classList.add('spot')}});
   document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.spot');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--gx',(e.clientX-r.left)+'px');c.style.setProperty('--gy',(e.clientY-r.top)+'px')},{passive:true});
   $$('.pc,.tm').forEach(c=>{c.classList.add('tilt');c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
   /* dark panels carry a warm glow that follows the pointer */
   $$('.npanel,.vcard,.rsum').forEach(p=>{const g=document.createElement('i');g.className='ng';g.setAttribute('aria-hidden','true');p.prepend(g);
    p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect();p.style.setProperty('--mx',(e.clientX-r.left)+'px');p.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})});
   /* tilt for the featured card and the quote */
   $$('.quote').forEach(c=>{c.style.transformStyle='preserve-3d';c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    M.animate(c,{rotateY:px*6,rotateX:-py*6,transformPerspective:1000},{type:'spring',stiffness:200,damping:20})});c.addEventListener('pointerleave',()=>M.animate(c,{rotateY:0,rotateX:0},{type:'spring',stiffness:150,damping:12}))});
   /* footer letters lean away from the cursor */
   const bl=$('#bigl');bl.addEventListener('pointermove',e=>bl.querySelectorAll('div').forEach(c=>{const r=c.getBoundingClientRect(),dx=r.left+r.width/2-e.clientX,d=Math.abs(dx),f=Math.max(0,1-d/300);M.animate(c,{y:-f*30,rotate:dx/30*f*5},{type:'spring',stiffness:260,damping:14})}));
   bl.addEventListener('pointerleave',()=>bl.querySelectorAll('div').forEach(c=>M.animate(c,{y:0,rotate:0},{type:'spring',stiffness:200,damping:10})));
  }
 }}
