/* how it works: four stations and one phone. The phone shows the station that is open; stations advance by
   themselves while the section is on screen (a thin line fills under the open one), and a click opens one
   and stops the advancing. Everything fits one screen: no pinning, no extra scrolling. */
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
<div class="lg"><span>פחת שנתי<small>מחושב אוטומטית</small></span><b>₪<span class="o" data-v="393">393</span></b></div><div class="stmp">נרשם<br>ומוכר</div></div>`,
`<div class="sc paper"><h4>הגשות</h4><div class="sub">נובמבר · כל מה שהוגש בשמך</div>
<div class="fl"><div class="r"><span>דוח מע״מ דו־חודשי</span><span class="st">✓ הוגש</span></div><div class="pb"><i></i></div></div>
<div class="fl"><div class="r"><span>מקדמת מס הכנסה</span><span class="st">✓ שולמה</span></div><div class="pb"><i></i></div></div>
<div class="fl"><div class="r"><span>ביטוח לאומי</span><span class="st">✓ שולם</span></div><div class="pb"><i></i></div></div>
<div class="mail"><span class="mi"><svg class="ic"><use href="#i-mail"/></svg></span><span>העתק של כל ההגשות נשלח אלייך למייל</span></div></div>`,
`<div class="sc bank"><div class="time num">10:24</div><div class="date">יום שלישי, 15 בדצמבר</div>
<div class="nt n1"><div class="h"><b>הבנק</b><span>עכשיו</span></div><div class="amt num">₪<span class="o" data-v="4,860">4,860</span></div><p>החזר מס הכנסה הועבר לחשבונך</p></div>
<div class="nt n2" style="padding:12px 14px"><div class="h"><b>מאזן · רואי חשבון</b><span>עכשיו</span></div><p>ההחזר על 2024 נכנס. אם יש שאלות, אנחנו כאן.</p></div></div>`];
const how=$('#how'),btns=$$('#steps .stp'),desc=$('#sdesc'),scr=$('#hscr');
const mk=i=>{const t=document.createElement('template');t.innerHTML=SC[i].trim();return t.content.firstElementChild};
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
   .call(()=>{odo(o,'4,860',.05)})
   .fromTo(q('.n2'),{y:-40,autoAlpha:0},{y:0,autoAlpha:1,duration:.7},'+=1')}
};
const scenes=SC.map((_,i)=>{const e=mk(i);scr.appendChild(e);return e});
let cur=-1,auto=!reduce;
if(reduce)how.classList.add('manual');
const show=i=>{if(i===cur)return;const prev=scenes[cur],next=scenes[i];cur=i;
 btns.forEach((b,k)=>{const on=k===i;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 desc.textContent=btns[i].querySelector('.sp span').textContent;
 if(G){if(prev)G.to(prev,{autoAlpha:0,duration:.3,ease:'power2.in',onComplete:()=>prev.classList.remove('cur')});
  next.classList.add('cur');G.fromTo(next,{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.6,delay:prev?.15:0,ease:'expo.out'});play(next,i)}
 else{if(prev)prev.classList.remove('cur');next.classList.add('cur')}};
btns.forEach((b,i)=>{b.addEventListener('click',()=>{auto=false;how.classList.add('manual');show(i)});
 b.querySelector('.sb i').addEventListener('animationend',()=>{if(auto&&cur===i)show((i+1)%btns.length)})});
scenes[0].classList.add('cur');
new IntersectionObserver(([e])=>{how.classList.toggle('paused',!e.isIntersecting);if(e.isIntersecting&&cur<0){scenes[0].classList.remove('cur');show(0)}},{threshold:.3}).observe(how);
/* on a phone: swipe the phone (or tap it) to go to the next station, like stories. Right-to-left page, so a
   swipe toward the right side moves forward */
{const ph=$('#hph');let x0=null,y0=0;const go=d=>{auto=false;how.classList.add('manual');show((cur+d+btns.length)%btns.length)};
 ph.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 ph.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))go(dx>0?1:-1);else if(Math.abs(dx)<8&&Math.abs(dy)<8)go(1)});
 if(!fine)ph.style.cursor='pointer'}
if(fine)$$('#steps,#hph').forEach(el=>{el.addEventListener('pointerenter',()=>how.classList.add('hover'));el.addEventListener('pointerleave',()=>how.classList.remove('hover'))});
}
