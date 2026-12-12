/* process: a phone that tells the story of one receipt. On a scrolling desktop the phone stays in the middle
   of the screen and changes scene with the step you are reading; elsewhere each step carries its own phone. */
{
const SC=[
`<div class="sc"><div class="bar"><span class="av"><svg class="ic" style="color:#fff"><use href="#i-check"/></svg></span><div><b>מאזן · רואי חשבון</b><small>מחוברת</small></div></div>
<div class="bub me s-a"><div class="rc"><div class="tt"><span>מסך 27״</span><span>₪1,392</span></div><hr><div class="ln"></div><div class="ln s"></div><div class="ln"></div><hr><div class="tt"><span>סה״כ</span><span>1,392.00</span></div></div><div class="t">09:41 <span class="ck">✓✓</span></div></div>
<div class="bub me s-b">קבלה על המסך החדש<div class="t">09:41 <span class="ck">✓✓</span></div></div>
<div class="bub s-ty" style="display:none"><span class="dots"><i></i><i></i><i></i></span></div>
<div class="bub s-c">קיבלנו. נרשם עד מחר בערב, ונבדוק כמה מע״מ חוזר אלייך.<div class="t">09:44</div></div></div>`,
`<div class="sc paper"><h4>ספר הוצאות</h4><div class="sub">דצמבר · מיכל אדרי, עוסקת מורשית</div>
<div class="lg"><span>ציוד משרדי<small>מסך 27״ · נשלח 09:41</small></span><b>₪<span class="o" data-v="1,180">1,180</span></b></div>
<div class="lg"><span>מע״מ תשומות<small>18% מהסכום</small></span><b>₪<span class="o" data-v="212">212</span></b></div>
<div class="lg"><span>פחת שנתי<small>מחושב אוטומטית</small></span><b>₪<span class="o" data-v="393">393</span></b></div>
<span class="chip2">✓ הוצאה מוכרת</span><div class="stmp">נרשם<br>ומוכר</div></div>`,
`<div class="sc paper"><h4>הגשות</h4><div class="sub">נובמבר · כל מה שהוגש בשמך</div>
<div class="fl"><div class="r"><span>דוח מע״מ דו־חודשי</span><span class="st">✓ הוגש</span></div><div class="pb"><i></i></div></div>
<div class="fl"><div class="r"><span>מקדמת מס הכנסה</span><span class="st">✓ שולמה</span></div><div class="pb"><i></i></div></div>
<div class="fl"><div class="r"><span>ביטוח לאומי</span><span class="st">✓ שולם</span></div><div class="pb"><i></i></div></div>
<div class="mail"><span class="mi"><svg class="ic"><use href="#i-mail"/></svg></span><span>העתק של כל ההגשות נשלח אלייך למייל</span></div></div>`,
`<div class="sc bank"><div class="time num">10:24</div><div class="date">יום שלישי, 15 בדצמבר</div>
<div class="nt n1"><div class="h"><b>הבנק</b><span>עכשיו</span></div><div class="amt num">₪<span class="o" data-v="4,860">4,860</span></div><p>החזר מס הכנסה הועבר לחשבונך</p></div>
<div class="nt n2" style="padding:12px 14px"><div class="h"><b>מאזן · רואי חשבון</b><span>עכשיו</span></div><p>ההחזר על 2024 נכנס. אם יש שאלות, אנחנו כאן.</p></div></div>`];
const how=$('#how'),hs=$$('.hst');
const mk=i=>{const t=document.createElement('template');t.innerHTML=SC[i].trim();return t.content.firstElementChild};
const conf=root=>confetti(root);
const play=(root,i)=>{if(!G)return;const q=s=>root.querySelectorAll(s);G.killTweensOf(root.querySelectorAll('*'));
 const tl=G.timeline({defaults:{ease:'expo.out'}});
 if(i===0){const ty=root.querySelector('.s-ty');ty.style.display='none';q('.ck').forEach(c=>c.classList.remove('read'));
  tl.fromTo(q('.s-a'),{y:60,scale:.7,rotate:-6,autoAlpha:0},{y:0,scale:1,rotate:0,autoAlpha:1,duration:.8,ease:'back.out(1.6)'})
   .fromTo(q('.s-b'),{y:20,autoAlpha:0},{y:0,autoAlpha:1,duration:.5},'-=.35')
   .fromTo(q('.s-c'),{autoAlpha:0},{autoAlpha:0,duration:0},0)
   .call(()=>q('.ck').forEach(c=>c.classList.add('read')),null,'+=.5')
   .call(()=>{ty.style.display=''},null,'+=.2').fromTo(ty,{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:.3})
   .call(()=>{ty.style.display='none'},null,'+=1.1')
   .fromTo(q('.s-c'),{y:16,autoAlpha:0,scale:.9},{y:0,autoAlpha:1,scale:1,duration:.6,ease:'back.out(1.5)'})}
 if(i===1){tl.fromTo(q('h4,.sub'),{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,stagger:.06})
   .fromTo(q('.lg'),{x:-40,autoAlpha:0},{x:0,autoAlpha:1,duration:.7,stagger:.18},'-=.3')
   .call(()=>q('.o').forEach((o,k)=>{odo(o,o.dataset.v.replace(/\d/g,'0'));odo(o,o.dataset.v,.05+k*.15)}),null,'<')
   .fromTo(q('.chip2'),{scale:.6,autoAlpha:0},{scale:1,autoAlpha:1,duration:.5,ease:'back.out(2)'},'+=.2')
   .fromTo(q('.stmp'),{scale:2.4,autoAlpha:0,rotate:-30},{scale:1,autoAlpha:.9,rotate:-14,duration:.32,ease:'power4.in'})
   .to(root,{x:2,duration:.05,yoyo:true,repeat:3,clearProps:'x'})}
 if(i===2){tl.fromTo(q('h4,.sub'),{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,stagger:.06});
   q('.fl').forEach((f,k)=>{tl.fromTo(f,{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.5},k?'-=.2':'-=.3')
     .fromTo(f.querySelector('.pb i'),{scaleX:0},{scaleX:1,duration:.8,ease:'power2.inOut'})
     .fromTo(f.querySelector('.st'),{autoAlpha:0,x:-10},{autoAlpha:1,x:0,duration:.4,ease:'back.out(2)'},'-=.1')});
   tl.fromTo(q('.mail'),{y:30,autoAlpha:0},{y:0,autoAlpha:1,duration:.7,ease:'back.out(1.4)'})}
 if(i===3){const o=root.querySelector('.o');odo(o,'0,000');
  tl.fromTo(q('.time,.date'),{autoAlpha:0,y:-10},{autoAlpha:1,y:0,duration:.6,stagger:.08})
   .fromTo(q('.n1'),{y:-90,autoAlpha:0,scale:.9},{y:0,autoAlpha:1,scale:1,duration:.8,ease:'back.out(1.5)'},'+=.1')
   .call(()=>{odo(o,'4,860',.05);setTimeout(()=>conf(root),550)})
   .fromTo(q('.n2'),{y:-40,autoAlpha:0},{y:0,autoAlpha:1,duration:.7},'+=1')}
};
let mode='',cur=-1,scenes=[];
const sticky=()=>innerWidth>900&&pageScrolls();
const toFlat=()=>{if(mode==='flat')return;mode='flat';how.classList.add('flat');
 hs.forEach((h,i)=>{const slot=h.querySelector('.slot');if(!slot.firstChild){slot.innerHTML='<div class="ph"><div class="scr"></div></div>';const sc=mk(i);slot.querySelector('.scr').appendChild(sc);
  if(G){G.set(sc.children,{autoAlpha:0});onSeen(slot,()=>{h.classList.add('on');G.set(sc.children,{autoAlpha:1});play(sc,i)})}else h.classList.add('on')}})};
window.howFlat=toFlat;
const show=i=>{if(i===cur)return;const prev=scenes[cur],next=scenes[i];cur=i;
 hs.forEach((h,k)=>h.classList.toggle('on',k===i));
 if(G){if(prev)G.to(prev,{autoAlpha:0,scale:.94,duration:.35,ease:'power2.in',onComplete:()=>prev.classList.remove('cur')});
  next.classList.add('cur');G.fromTo(next,{autoAlpha:0,scale:1.06},{autoAlpha:1,scale:1,duration:.55,delay:prev?.2:0,ease:'expo.out'});play(next,i);
  G.to('#hph',{rotate:[-4,3,-3,4][i],y:[0,-10,0,-10][i],duration:1.2,ease:'expo.out'})}
 else{if(prev)prev.classList.remove('cur');next.classList.add('cur')}};
if(sticky()){mode='sticky';const scr=$('#hscr');scenes=SC.map((_,i)=>{const e=mk(i);scr.appendChild(e);return e});
 const vis=new Map();const io2=new IntersectionObserver(es=>{es.forEach(e=>vis.set(e.target,e.isIntersecting?e.intersectionRect.height:0));
  if(mode!=='sticky')return;let best=-1,bv=0;hs.forEach((h,k)=>{const v=vis.get(h)||0;if(v>bv+1){bv=v;best=k}});if(best>=0&&bv>80)show(best)},{threshold:Array.from({length:11},(_,i)=>i/10)});
 hs.forEach(h=>io2.observe(h));
 addEventListener('resize',()=>{if(mode==='sticky'&&!sticky())toFlat()});
}else toFlat();
}
