/* מאזן v4: everything that moves on the page.
   Motion is kept for moments that show what the office does: the hero file fills in and straightens as you
   scroll, the WhatsApp chat plays the four steps, deadlines count down, and the quote lights up as it is read. */
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const G=window.gsap,ST=window.ScrollTrigger,SPL=window.SplitText;
if(G){[ST,SPL].forEach(p=>p&&G.registerPlugin(p))}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const WA_NUM='972584673711';
const waUrl=t=>'https://wa.me/'+WA_NUM+'?text='+encodeURIComponent(t);
$$('[data-wa]').forEach(a=>a.href=waUrl(a.dataset.wa));
const money=v=>'₪'+Math.round(v).toLocaleString('en-US');
const dd=d=>String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0');

/* reveal once seen: one observer, any number of callbacks per element */
const seen=new Map();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRect.height>0){(seen.get(e.target)||[]).forEach(f=>f());seen.delete(e.target);io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
const onSeen=(el,f)=>{if(!el)return;const a=seen.get(el);if(a)a.push(f);else{seen.set(el,[f]);io.observe(el)}};

/* smooth scroll on fine pointers */
let lenis=null;
if(G&&fine&&!reduce&&window.Lenis){lenis=new Lenis({lerp:.1});G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0);if(ST)lenis.on('scroll',ST.update)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();if(lenis)lenis.scrollTo(t,{offset:-70});else t.scrollIntoView({behavior:reduce?'auto':'smooth'})}));

/* nav: glass once the page moves; the link of the section on screen is lit */
{const nav=$('#nav');const f=()=>nav.classList.toggle('stuck',scrollY>10);addEventListener('scroll',f,{passive:true});f();
 const links=$$('.links a'),secs=links.map(l=>$(l.getAttribute('href')));
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
 secs.forEach(s=>s&&o.observe(s))}

/* ---------- hero file ---------- */
const DOC={v:[3.1,7.4,10.2,14.9,18.3,22.6,26,29.8,34.1,38.7,43.5,47.53],total:48920};
const sparkDraw=()=>{const v=DOC.v,mx=v[v.length-1]*1.1,W=120,H=34,n=v.length;
 const pt=v.map((y,k)=>[k*W/(n-1),H-(y/mx)*H]),l='M'+pt.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
 $('#spark .sl').setAttribute('d',l);$('#spark .sa').setAttribute('d',l+`L${W} ${H}L0 ${H}Z`);
 const d=$('#spark .sd');d.setAttribute('cx',pt[n-1][0]);d.setAttribute('cy',pt[n-1][1])};
sparkDraw();
{const n=new Date(),d=new Date(n.getFullYear(),n.getMonth()+(n.getDate()>15?1:0),15);$('#kDue').textContent=dd(d);$('#nDate').textContent=dd(d);
 const days=Math.max(0,Math.round((d-n)/864e5));$('.anext .ring .p').style.strokeDashoffset=Math.min(.94,days/31).toFixed(3)}
const TK='<svg class="tk" viewBox="0 0 30 24" aria-hidden="true"><path pathLength="1" d="M2.5 13.5c2.2 1.4 4.3 3.6 6.1 7.2C12.6 12 19 5.2 27.5 2"/></svg>';
const row=(ic,t,s,d,a)=>`<li><span class="ti"><svg class="ic"><use href="#i-${ic}"/></svg></span><span>${t}<small>${s}</small></span><span class="d num">${d}</span><span class="a num">${a}</span>${TK}</li>`;
{const n=Date.now(),D=k=>dd(new Date(n-k*864e5));
 $('#rows').innerHTML=row('receipt','קבלה 16','מסך 27״, מוכר כהוצאה',D(0),'₪1,392')+row('file-check','דוח מע״מ דו־חודשי','הוגש, העתק נשלח במייל',D(1),'₪3,212')+row('landmark','מקדמת מס הכנסה','שולמה',D(2),'₪1,480')+row('receipt','קבלה 15','תוכנת עיצוב, מוכר כהוצאה',D(3),'₪189')}

/* ---------- hero motion ---------- */
if(G&&!reduce){
 const tl=G.timeline({defaults:{ease:'expo.out'}});
 if(SPL){const sp=new SPL('#h1 span',{type:'words',mask:'words'});tl.from(sp.words,{yPercent:110,duration:1.2,stagger:.06},.1)}
 tl.from('.eyebrow',{y:12,autoAlpha:0,duration:.8},0).from('#hsub',{y:16,autoAlpha:0,duration:1},.45).from('#ctas>*',{y:16,autoAlpha:0,duration:.9,stagger:.08},.6).from('.hnote',{autoAlpha:0,duration:.8},.8)
   .from('#app',{y:80,autoAlpha:0,duration:1.6},.55)
   .from('#rows li',{x:-20,autoAlpha:0,duration:.6,stagger:.08},1.2)
   .fromTo('#rows .tk path',{strokeDashoffset:1},{strokeDashoffset:0,duration:.4,stagger:.12,ease:'power2.out'},1.5)
   .fromTo('#spark .sl',{strokeDasharray:300,strokeDashoffset:300},{strokeDashoffset:0,duration:1.6,ease:'power2.inOut'},1.1)
   .from('.kbar i',{scaleX:0,duration:1.4},1.2);
 /* the window starts tilted back and stands up as the page scrolls */
 if(ST)G.fromTo('#app',{rotateX:22,scale:.94},{rotateX:0,scale:1,ease:'none',scrollTrigger:{trigger:'#stage',start:'top 85%',end:'top 15%',scrub:.6}});
 /* a new receipt arrives every few seconds: written into the table, ticked, and added to the total */
 const R=[['דלק','₪312',312],['ארוחת עסקים','₪264',264],['ציוד משרדי','₪137',137],['הדרכה מקצועית','₪650',650],['טלפון ואינטרנט','₪219',219],['תוכנת הנהלת חשבונות','₪99',99]];
 let k=0,nr=17,live=true;new IntersectionObserver(([e])=>live=e.isIntersecting).observe($('#app'));
 setInterval(()=>{if(!live||document.hidden)return;const [what,amt,v]=R[k++%R.length],ul=$('#rows');
  const t=document.createElement('template');t.innerHTML=row('receipt','קבלה '+(nr++),what+', מוכר כהוצאה',dd(new Date()),amt).trim();const li=t.content.firstChild;li.classList.add('new');
  ul.prepend(li);const last=ul.lastElementChild;
  G.timeline().from(li,{height:0,autoAlpha:0,paddingBlock:0,duration:.6,ease:'expo.out'}).to(last,{height:0,autoAlpha:0,paddingBlock:0,duration:.5,ease:'power2.in',onComplete:()=>last.remove()},'<')
   .fromTo(li.querySelector('.tk path'),{strokeDashoffset:1},{strokeDashoffset:0,duration:.45},'-=.1')
   .call(()=>setTimeout(()=>li.classList.remove('new'),1800));
  const o={v:DOC.total};DOC.total+=v;DOC.v[DOC.v.length-1]+=v/1000;sparkDraw();
  G.to(o,{v:DOC.total,duration:1.1,ease:'power2.out',onUpdate:()=>$('#kExp').textContent=money(o.v)});
  if(DOC.total>60000){DOC.total=48920;DOC.v[DOC.v.length-1]=47.53}},4200);
}else{$$('#rows .tk path').forEach(p=>p.style.strokeDashoffset=0)}

/* headings and blocks rise when they arrive */
if(G&&!reduce){
 $$('.rv').forEach(h=>{if(SPL){const sp=new SPL(h,{type:'lines',mask:'lines'});G.set(sp.lines,{yPercent:100});onSeen(h,()=>G.to(sp.lines,{yPercent:0,duration:1.1,stagger:.08,ease:'expo.out'}))}});
 const group=(sel,from)=>{const els=$$(sel);G.set(els,{autoAlpha:0,...from});els.forEach((el,i)=>onSeen(el,()=>G.to(el,{autoAlpha:1,x:0,y:0,duration:1,delay:(i%3)*.08,ease:'expo.out'})))};
 group('.tile',{y:40});group('.dc',{y:40});group('.tm',{y:40});group('.fl details',{y:20});group('.cred li',{y:10});
 onSeen($('.ann'),()=>G.fromTo('.ann .pb i',{scaleX:0},{scaleX:1,duration:1.6,ease:'power2.inOut'}));
 onSeen($('.yrs'),()=>G.from('.yrs i',{y:10,autoAlpha:0,stagger:.08,duration:.6,ease:'expo.out'}));
 onSeen($('.vat'),()=>G.from('.vat span',{y:14,autoAlpha:0,stagger:.07,duration:.6,ease:'expo.out'}));
 onSeen($('.rep'),()=>G.timeline().from('.letter',{y:20,autoAlpha:0,duration:.8,ease:'expo.out'}).from('.stamp',{scale:1.6,autoAlpha:0,duration:.35,ease:'power3.in'},'+=.1').to('.rep',{x:2,duration:.05,yoyo:true,repeat:3}));
 onSeen($('.ch'),()=>G.from('.bignum',{y:40,autoAlpha:0,duration:1.2,ease:'expo.out'}));
}

/* pointer light on cards */
if(fine)document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.spot');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--gx',(e.clientX-r.left)+'px');c.style.setProperty('--gy',(e.clientY-r.top)+'px')},{passive:true});

/* ---------- how: the chat plays the four steps, and the matching step lights up ---------- */
{const box=$('#pmsgs'),steps=$$('#steps li');const t=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
 const S=[[0,'me','<div class="ph"></div>',1],[1,'her','קיבלתי. דלק, מוכר כהוצאה. נרשם בספרים ✓'],[2,'her','דיווח המע״מ לנובמבר–דצמבר הוגש. העתק שלח לך במייל.'],[3,'her','ועוד דבר: נמצא החזר מס על 2023. הבקשה הוגשה.'],[3,'me','איזה כיף, תודה!']];
 let i=0,run=false,timer=0;
 const light=k=>steps.forEach((s,j)=>s.classList.toggle('on',j===k));
 const add=()=>{if(i>=S.length){timer=setTimeout(()=>{box.innerHTML='';i=0;add()},3500);return}
  const [k,who,txt,rc]=S[i++];light(k);
  const typing=who==='her'?(()=>{const d=document.createElement('div');d.className='typing';d.innerHTML='<i></i><i></i><i></i>';box.append(d);return d})():null;
  timer=setTimeout(()=>{typing&&typing.remove();const m=document.createElement('div');m.className='msg '+who+(rc?' rc':'');m.innerHTML=txt+`<small>${t()} ${who==='me'?'✓✓':''}</small>`;box.append(m);
   while(box.children.length>4)box.firstElementChild.remove();
   if(G&&!reduce)G.from(m,{y:14,autoAlpha:0,scale:.96,duration:.45,ease:'expo.out',transformOrigin:who==='me'?'left bottom':'right bottom'});
   timer=setTimeout(add,who==='me'?1100:1900)},typing?1200:300)};
 if(reduce){light(0);S.forEach(([,who,txt])=>{const m=document.createElement('div');m.className='msg '+who;m.innerHTML=txt;box.append(m)});while(box.children.length>4)box.firstElementChild.remove()}
 else{light(0);new IntersectionObserver(([e])=>{if(e.isIntersecting&&!run){run=true;add()}else if(!e.isIntersecting&&run){run=false;clearTimeout(timer)}},{threshold:.35}).observe($('.phone'))}}

/* ---------- who: index of fields and one sheet ---------- */
{const N=[
 ['פרילנסרים בהייטק','מפתחים, מעצבי מוצר ויועצים שעובדים מול לקוחות מחו״ל',['חשבוניות בדולרים ושערי המרה','מע״מ אפס על שירות ללקוח בחו״ל','קרן השתלמות לעצמאים'],'מע״מ אפס חל רק בתנאים מסוימים. כדאי לבדוק כל לקוח בחו״ל לפני שמוציאים לו חשבונית.'],
 ['מטפלים ומאמנים','פסיכותרפיסטים, קלינאיות, מאמני כושר ומטפלים פרטיים',['עוסק פטור או מורשה','קליניקה בבית: מה מוכר','ביטוח לאומי לעצמאים'],'קליניקה בבית מכירה בחלק מהוצאות הבית, אבל רק בחלק היחסי ועם תיעוד מסודר.'],
 ['יוצרים ומעצבים','צלמים, מעצבים גרפיים, יוצרי תוכן ומשפיענים',['ציוד ותוכנות כהוצאה','הכנסות מפלטפורמות','ברטר ומוצרים במתנה'],'מוצר שקיבלתם תמורת פוסט נחשב הכנסה, גם כשלא עבר כסף.'],
 ['קבלנים ובעלי מקצוע','חשמלאים, שיפוצניקים, אינסטלטורים וקבלני משנה',['אישור ניכוי מס במקור','רכב וכלי עבודה','עבודה עם קבלני משנה'],'בלי אישור ניכוי במקור בתוקף, הלקוחות מנכים לכם מכל תשלום בשיעור המרבי.'],
 ['חנויות אונליין','מוכרים באתר, באטסי או באמזון, בארץ ובחו״ל',['מלאי ועלות מכר','עמלות סליקה ופלטפורמות','יבוא ומכס'],'ספירת המלאי בסוף השנה משנה ישירות את הרווח שמדווח, ולכן גם את המס.'],
 ['משכירי דירות','דירה אחת או כמה, בארץ או בחו״ל',['מסלול 10%, פטור או מסלול רגיל','הכנסה משכירות בחו״ל','דיווח נכון בדוח השנתי'],'המסלול הכי משתלם תלוי בגובה שכר הדירה ובהוצאות, וכדאי לבדוק אותו מחדש כל שנה.']];
 const list=$('#nlist'),pan=$('#npan'),nx=$('#nx'),narrow=matchMedia('(max-width:860px)');
 list.innerHTML=N.map(([t,w],k)=>`<li role="presentation"><button type="button" role="tab" id="nt${k}" aria-controls="npan" aria-selected="${!k}" tabindex="${k?-1:0}" class="nrow${k?'':' on'}"><span class="nm">${t}</span><span class="nw2">${w}</span></button></li>`).join('');
 const rows=$$('.nrow',list);let cur=-1;
 const fill=k=>{const [t,,L,trap]=N[k];
  pan.innerHTML=`<h3>${t}</h3><p class="nlab">מה אנחנו בודקים אצלכם</p><ul class="nchk">${L.map(x=>`<li>${TK}<span>${x}</span></li>`).join('')}</ul><div class="ntrap"><p class="nlab">הטעות שאנחנו רואים הכי הרבה</p><p>${trap}</p></div><a class="btn w" target="_blank" rel="noopener" href="${waUrl('היי, אשמח לשמוע איך אתם עובדים עם '+t)}"><svg class="ic"><use href="#i-message-circle"/></svg>לשאול על ${t}</a>`;
  pan.setAttribute('aria-labelledby','nt'+k);
  if(G&&!reduce){G.fromTo(pan.children,{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:.5,stagger:.05,ease:'expo.out'});G.fromTo(pan.querySelectorAll('.tk path'),{strokeDashoffset:1},{strokeDashoffset:0,duration:.35,stagger:.12,delay:.2})}
  else pan.querySelectorAll('.tk path').forEach(p=>p.style.strokeDashoffset=0)};
 const pick=(k,focus)=>{if(k===cur)return;cur=k;rows.forEach((r,i)=>{const on=i===k;r.classList.toggle('on',on);r.setAttribute('aria-selected',on);r.tabIndex=on?0:-1});
  if(narrow.matches)rows[k].parentElement.after(pan);else if(pan.parentElement!==nx)nx.append(pan);fill(k);if(focus)rows[k].focus()};
 rows.forEach((r,k)=>{r.addEventListener('click',()=>pick(k));let t=0;if(fine){r.addEventListener('pointerenter',()=>{t=setTimeout(()=>pick(k),110)});r.addEventListener('pointerleave',()=>clearTimeout(t))}
  r.addEventListener('keydown',e=>{const m={ArrowDown:1,ArrowUp:-1,ArrowLeft:1,ArrowRight:-1}[e.key];if(m){e.preventDefault();pick((k+m+N.length)%N.length,true)}})});
 narrow.addEventListener('change',()=>{const k=cur;cur=-1;pick(k)});pick(0)}

/* ---------- dates: worked out from today, each with a ring that fills as it nears ---------- */
{const now=new Date(),y=now.getFullYear(),M=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
 const L=[];for(let k=0;k<2;k++){const d=new Date(y,now.getMonth()+k+(now.getDate()>15?1:0),15);L.push([d,'כל חודש','מע״מ, מקדמות וניכויים','דיווח ותשלום עד ה־15, חודשי או דו־חודשי.'])}
 const add=(m,d,tag,t,s)=>{let dt=new Date(y,m,d);if(dt<now)dt=new Date(y+1,m,d);L.push([dt,tag,t,s])};
 add(2,31,'מעסיקים','טופסי 106 לעובדים','מסירה לכל עובד על השנה שעברה.');add(6,18,'ביטוח לאומי','דיווח 126 חציוני','דיווח על ינואר עד יוני.');add(11,31,'סוף שנה','סגירת שנה וחיסכון במס','הפקדות לפנסיה ולקרן השתלמות לפני 31.12.');add(4,31,'דוח שנתי','דוח שנתי ליחיד','המועד וההארכות מתפרסמים בכל שנה.');
 L.sort((a,b)=>a[0]-b[0]);
 $('#dl').innerHTML=L.slice(0,6).map(([d,tag,t,s],k)=>{const days=Math.round((d-now)/864e5);return `<li class="dc spot${k===0?' first':''}"><div class="dtop"><span class="day num">${d.getDate()}</span><span class="mo">${M[d.getMonth()]}<small>${days<=0?'היום':days===1?'מחר':'בעוד '+days+' ימים'}</small></span><svg class="cd" viewBox="0 0 48 48" aria-hidden="true"><circle class="tr" cx="24" cy="24" r="20"/><circle class="pr" cx="24" cy="24" r="20" pathLength="1" style="--p:${Math.max(.06,1-Math.min(1,days/75)).toFixed(3)}"/></svg></div><span class="tg">${tag}</span><h4>${t}</h4><p>${s}</p><a class="rem" target="_blank" rel="noopener" href="${waUrl('היי, אשמח לתזכורת לפני '+t)}"><svg class="ic"><use href="#i-bell"/></svg>תזכורת בווטסאפ</a></li>`}).join('');
 $$('.dc').forEach(c=>onSeen(c,()=>c.classList.add('in')))}

/* ---------- the quote lights up word by word as it is read, then is signed ---------- */
{const q=$('#vq'),sig=$$('.vsig path');
 if(G&&!reduce&&SPL){const W=new SPL(q,{type:'words',wordsClass:'vw'}).words;
  if(ST){G.to(W,{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:q,start:'top 80%',end:'bottom 50%',scrub:.6}});ST.create({trigger:q,start:'bottom 55%',once:true,onEnter:()=>G.to(sig,{strokeDashoffset:0,duration:1.4,ease:'power1.inOut'})})}
  else onSeen(q,()=>{G.to(W,{opacity:1,stagger:.05});G.to(sig,{strokeDashoffset:0,duration:1.4,delay:1})})}
 else sig.forEach(p=>p.style.strokeDashoffset=0)}

/* ---------- refund check ---------- */
{const Q=[['בשש השנים האחרונות עבדתם חלק מהשנה בלבד?','למשל: התחלתם או סיימתם עבודה באמצע השנה, או הייתם בחל״ת.',2],
 ['החלפתם מקום עבודה, או עבדתם בשתי עבודות באותה שנה?','שני מעסיקים באותה שנה הם סיבה נפוצה לניכוי מס עודף.',2],
 ['תרמתם לעמותה מוכרת, מעל 200 ₪ בשנה?','על תרומה לעמותה עם אישור לפי סעיף 46 מגיע זיכוי.',1],
 ['יש לכם תואר אקדמי שסיימתם בשנים האחרונות?','סיום תואר או לימודי מקצוע מזכה בנקודות זיכוי.',1],
 ['משכתם כספים מקופת גמל, פיצויים או פנסיה?','משיכה כזו מנוכה לעתים במס גבוה מהנדרש.',2]];
 const box=$('#quiz'),rN=$('#rN'),segs=$$('#rSeg i');let k=0,ans=[],flow=null;
 const tally=()=>{const n=ans.filter(Boolean).length;if(flow)flow.update(n);else rN.textContent=n;segs.forEach((g,i)=>g.className=i<ans.length?(ans[i]?'y':'n'):'')};
 if(window.customElements)customElements.whenDefined('number-flow').then(()=>{flow=document.createElement('number-flow');flow.className='num';flow.update(ans.filter(Boolean).length);rN.replaceWith(flow)});
 const bar=()=>`<div class="qbar">${Q.map((_,i)=>`<i class="${i<k?'done':i===k?'on':''}"></i>`).join('')}</div>`;
 const step=f=>{if(k>=Q.length)return result();const [q,h]=Q[k];
  box.innerHTML=`${bar()}<p class="qn">שאלה ${k+1} מתוך ${Q.length}</p><p class="qq">${q}</p><p class="qhint">${h}</p><div class="qa"><button type="button" class="y" data-v="1">כן</button><button type="button" data-v="0">לא</button></div>`;
  if(G&&!reduce)G.from(box.querySelectorAll('.qq,.qhint,.qa button'),{y:12,autoAlpha:0,duration:.5,stagger:.05,ease:'expo.out'});if(f)box.querySelector('.qa button').focus({preventScroll:true})};
 const result=()=>{const sc=ans.reduce((s,v,i)=>s+(v?Q[i][2]:0),0),yes=Q.filter((_,i)=>ans[i]).map(x=>x[0].replace('?',''));
  const lv=sc>=3?['שווה לבדוק','יש כאן כמה סיבות נפוצות להחזר מס. בדיקה של השנים הפתוחות תגיד אם ובכמה.']:sc>=1?['ייתכן','יש סיבה אחת לפחות. ייתכן שמגיע לכם החזר, ושווה בדיקה קצרה.']:['כנראה שלא','מהתשובות לא עולה סיבה נפוצה להחזר. אם יש לכם הכנסות נוספות, עדיין אפשר לשאול.'];
  const msg=`היי, עשיתי את בדיקת ההחזר באתר. ${yes.length?'עניתי כן על: '+yes.join('; ')+'.':'עניתי לא על כל השאלות.'} אשמח לבדיקה.`;
  box.innerHTML=`${bar()}<div class="qres"><span class="bd">${lv[0]}</span><h3>${lv[1]}</h3>${yes.length?`<ul>${yes.map(y=>`<li>${y}</li>`).join('')}</ul>`:''}<div class="row"><a class="btn w" target="_blank" rel="noopener" href="${waUrl(msg)}"><svg class="ic"><use href="#i-message-circle"/></svg>שלחו לנו את התשובות</a><button type="button" class="again">להתחיל מחדש</button></div><p class="fine">בדיקה כללית, לא ייעוץ. התשובה הסופית רק אחרי שעוברים על התיק.</p></div>`;
  if(G&&!reduce)G.from(box.querySelectorAll('.qres>*'),{y:14,autoAlpha:0,duration:.6,stagger:.07,ease:'expo.out'})};
 box.addEventListener('click',e=>{const b=e.target.closest('.qa button');if(b){ans[k]=b.dataset.v==='1';k++;tally();step(true);return}if(e.target.closest('.again')){k=0;ans=[];tally();step(true)}});
 step(false)}

/* faq: one open at a time (name attribute), smooth height */
$$('.fl details').forEach(d=>{const s=d.querySelector('summary'),p=d.querySelector('p');s.addEventListener('click',e=>{if(reduce||!p.animate)return;e.preventDefault();
 if(d.open){const h=p.offsetHeight;p.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:240,easing:'ease-in'}).onfinish=()=>d.open=false}
 else{$$('.fl details[open]').forEach(o=>o!==d&&(o.open=false));d.open=true;const h=p.offsetHeight;p.animate([{height:'0px',opacity:0},{height:h+'px',opacity:1}],{duration:360,easing:'cubic-bezier(.22,1,.36,1)'})}})});

/* dialogs */
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>{const d=$('#'+b.dataset.open);if(d&&d.showModal)d.showModal()}));

/* stretched preview frames that never scroll: show everything as if already read */
setTimeout(()=>{if(document.documentElement.scrollHeight<=innerHeight+4&&G){ST&&ST.getAll().forEach(t=>t.progress&&t.progress(1));$$('.vw').forEach(w=>w.style.opacity=1)}},1500);
