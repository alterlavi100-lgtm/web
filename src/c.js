const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const small=innerWidth<760;
const G=(!reduce&&window.gsap)?gsap:null;
if(G){['ScrollTrigger','SplitText','Flip'].forEach(n=>{if(window[n])G.registerPlugin(window[n])})}
const fmt=n=>n.toLocaleString('en-US');
/* every call to action opens WhatsApp with a ready message (the site itself takes no orders) */
const WA_NUM='972584673711';const waUrl=t=>`https://wa.me/${WA_NUM}?text=${encodeURIComponent(t)}`;
document.addEventListener('click',e=>{const a=e.target.closest('[data-wa]');if(!a)return;a.href=waUrl(a.dataset.wa)},true);
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=waUrl(a.dataset.wa);a.target='_blank'});
const pageScrolls=()=>document.documentElement.scrollHeight-innerHeight>200&&innerHeight<Math.max(screen.height||0,1200)*1.15;
const scrolls=pageScrolls();

/* odometer: digit columns that roll to the value */
function odo(el,str,delay=0){
 el.setAttribute('aria-label',str);
 const ch=[...str],mask=ch.map(c=>/\d/.test(c)?'d':c).join('');
 let w=el.querySelector('.od');
 if(!w||w.dataset.m!==mask){
  w=document.createElement('span');w.className='od';w.setAttribute('aria-hidden','true');w.dataset.m=mask;
  w.innerHTML=ch.map(c=>/\d/.test(c)?'<span class="c"><span class="s">'+'0123456789'.split('').map(d=>'<span>'+d+'</span>').join('')+'</span></span>':'<span>'+c+'</span>').join('');
  el.textContent='';el.appendChild(w);void w.offsetWidth}
 let k=0;w.querySelectorAll('.s').forEach((s,i)=>{const d=ch.filter(c=>/\d/.test(c))[i];s.style.transitionDelay=(delay+k*.06)+'s';s.style.transform=`translateY(${-d}em)`;k++})}

/* reveal when a real part of the element is on the visible screen (works inside a viewer frame too) */
const seenCbs=new Map();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const h=e.boundingClientRect.height,v=e.intersectionRect.height;
 if(v>=Math.min(h*.3,140)||v>=h-2){const cbs=seenCbs.get(e.target)||[];seenCbs.delete(e.target);io.unobserve(e.target);cbs.forEach(f=>f())}}),{threshold:[0,.05,.1,.2,.3,.5,.75,1]});
const onSeen=(el,cb)=>{if(!el)return;const a=seenCbs.get(el);if(a)a.push(cb);else{seenCbs.set(el,[cb]);io.observe(el)}};

/* header, progress, drawer */
{const hdr=$('#hdr'),prog=$('#prog');let ly=scrollY;
 addEventListener('scroll',()=>{const y=scrollY;hdr.classList.toggle('stuck',y>10);hdr.classList.toggle('hide',y>ly&&y>600&&!hdr.contains(document.activeElement));ly=y;
  prog.style.transform=`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`},{passive:true});
 const dr=$('#drawer'),bg=$('#burger');const set=o=>{dr.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)$('#dx').focus();else bg.focus()};
 bg.addEventListener('click',()=>set(true));$('#dx').addEventListener('click',()=>set(false));
 dr.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&dr.classList.contains('open'))set(false)});}

/* belt of topics under the hero */
{const B=['מע״מ','החזרי מס','דוחות שנתיים','שכר ועובדים','פתיחת עסק','ביטוח לאומי','חברה בע״מ','ייצוג מול הרשויות'];
 const h=B.map((t,k)=>`<span class="bp${k%2?' o':''}">${t}</span><i class="dot"></i>`).join('');$('#beltTr').innerHTML=h+h;
}

/* the client file in the hero: today's dates on the ledger, and a thin line of recognised expenses this year
   (in thousands of shekels, one point a month; the last point grows when a receipt comes in) */
const DOC={v:[3.1,7.4,10.2,14.9,18.3,22.6,26,29.8,34.1,38.7,43.5,47.53],total:48920};
const sparkDraw=()=>{const v=DOC.v,mx=v[v.length-1]*1.12,W=150,H=52,n=v.length;
 const pt=v.map((y,k)=>[3+k*(W-8)/(n-1),H-3-(y/mx)*(H-8)]),l='M'+pt.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
 $('#spark .sl').setAttribute('d',l);$('#spark .sa').setAttribute('d',l+`L${pt[n-1][0].toFixed(1)} ${H}L3 ${H}Z`);
 const d=$('#spark .sd');d.setAttribute('cx',pt[n-1][0]);d.setAttribute('cy',pt[n-1][1])};
sparkDraw();
{const dd=k=>{const d=new Date(Date.now()-k*864e5);return String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')};
 $$('#led time').forEach((t,k)=>t.textContent=dd(2-k));
 $$('#doc path').forEach(p=>p.setAttribute('pathLength',1))}

/* upcoming deadlines, worked out from today's date */
{const now=new Date(),y=now.getFullYear(),M=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
 const L=[];for(let k=0;k<2;k++){const d=new Date(y,now.getMonth()+k+(now.getDate()>15?1:0),15);L.push([d,'כל חודש','מע״מ, מקדמות וניכויים','דיווח ותשלום עד ה־15, חודשי או דו־חודשי.'])}
 const add=(m,d,tag,t,s)=>{let dt=new Date(y,m,d);if(dt<now)dt=new Date(y+1,m,d);L.push([dt,tag,t,s])};
 add(2,31,'מעסיקים','טופסי 106 לעובדים','מסירה לכל עובד על השנה שעברה.');add(6,18,'ביטוח לאומי','126 חציוני','דיווח על ינואר–יוני.');add(11,31,'סוף שנה','סגירת שנה וחיסכון במס','הפקדות לפנסיה ולקרן השתלמות לפני 31.12.');add(4,31,'דוח שנתי','דוח שנתי ליחיד','המועד וההארכות מתפרסמים בכל שנה.');
 L.sort((a,b)=>a[0]-b[0]);
 $('#dl').innerHTML=L.slice(0,6).map(([d,tag,t,s],k)=>{const days=Math.round((d-now)/864e5);return `<li class="dc${k===0?' first':''}"><div class="top"><span class="day num">${d.getDate()}</span><span class="mo">${M[d.getMonth()]}<small>${days<=0?'היום':days===1?'מחר':'בעוד '+days+' ימים'}</small></span></div><span class="t">${tag}</span><h4>${t}</h4><p>${s}</p><a class="rem" target="_blank" rel="noopener" href="${waUrl('היי, אשמח לתזכורת לפני '+t)}"><span class="i"><svg class="ic"><use href="#i-bell"/></svg></span><span>תזכורת בווטסאפ</span></a></li>`}).join('');
 const dl=$('#dl'),step=()=>dl.firstElementChild.getBoundingClientRect().width+16;
 $('#dNext').addEventListener('click',()=>dl.scrollBy({left:-step(),behavior:'smooth'}));$('#dPrev').addEventListener('click',()=>dl.scrollBy({left:step(),behavior:'smooth'}));
}

/* next deadline on the file card in the hero */
{const n=new Date(),d=new Date(n.getFullYear(),n.getMonth()+(n.getDate()>15?1:0),15);$('#nextDate').textContent=String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')}

/* who we work with: an index of fields on one side and one file sheet on the other. Choosing a field
   (hover or click; arrow keys too) runs a marker over its line and fills the sheet: what we check for that field,
   ticked off in pencil, and the mistake we see most. On narrow screens the sheet opens under the chosen line. */
{const N=[
 ['פרילנסרים בהייטק','מפתחים, מעצבי מוצר ויועצים שעובדים מול לקוחות מחו״ל',['חשבוניות בדולרים ושערי המרה','מע״מ אפס על שירות ללקוח בחו״ל','קרן השתלמות לעצמאים'],'מע״מ אפס חל רק בתנאים מסוימים. כדאי לבדוק כל לקוח בחו״ל לפני שמוציאים לו חשבונית.'],
 ['מטפלים ומאמנים','פסיכותרפיסטים, קלינאיות, מאמני כושר ומטפלים פרטיים',['עוסק פטור או מורשה','קליניקה בבית: מה מוכר','ביטוח לאומי לעצמאים'],'קליניקה בבית מכירה בחלק מהוצאות הבית, אבל רק בחלק היחסי ועם תיעוד מסודר.'],
 ['יוצרים ומעצבים','צלמים, מעצבים גרפיים, יוצרי תוכן ומשפיענים',['ציוד ותוכנות כהוצאה','הכנסות מפלטפורמות','ברטר ומוצרים במתנה'],'מוצר שקיבלתם תמורת פוסט נחשב הכנסה, גם כשלא עבר כסף.'],
 ['קבלנים ובעלי מקצוע','חשמלאים, שיפוצניקים, אינסטלטורים וקבלני משנה',['אישור ניכוי מס במקור','רכב וכלי עבודה','עבודה עם קבלני משנה'],'בלי אישור ניכוי במקור בתוקף, הלקוחות מנכים לכם מכל תשלום בשיעור המרבי.'],
 ['חנויות אונליין','מוכרים באתר, באטסי או באמזון, בארץ ובחו״ל',['מלאי ועלות מכר','עמלות סליקה ופלטפורמות','יבוא ומכס'],'ספירת המלאי בסוף השנה משנה ישירות את הרווח שמדווח, ולכן גם את המס.'],
 ['משכירי דירות','דירה אחת או כמה, בארץ או בחו״ל',['מסלול 10%, פטור או מסלול רגיל','הכנסה משכירות בחו״ל','דיווח נכון בדוח השנתי'],'המסלול הכי משתלם תלוי בגובה שכר הדירה ובהוצאות, וכדאי לבדוק אותו מחדש כל שנה.']];
 const TK='<svg class="tk" viewBox="0 0 30 24" aria-hidden="true"><path pathLength="1" d="M2.5 13.5c2.2 1.4 4.3 3.6 6.1 7.2C12.6 12 19 5.2 27.5 2"/></svg>';
 const list=$('#nlist'),pan=$('#npan'),nx=$('#nx');
 list.innerHTML=N.map(([t,w],k)=>`<li role="presentation"><button type="button" role="tab" id="nt${k}" aria-controls="npan" aria-selected="${!k}" tabindex="${k?-1:0}" class="nrow${k?'':' on'}"><span class="nm">${t}</span><span class="nw2">${w}</span></button></li>`).join('');
 const rows=$$('.nrow',list);let cur=-1;
 const narrow=matchMedia('(max-width:900px)');
 const fill=k=>{const [t,,L,trap]=N[k];
  pan.innerHTML=`<h3>${t}</h3><p class="nlab">מה אנחנו בודקים אצלכם</p><ul class="nchk">${L.map(x=>`<li>${TK}<span>${x}</span></li>`).join('')}</ul><div class="ntrap"><p class="nlab">הטעות שאנחנו רואים הכי הרבה</p><p>${trap}</p></div><a class="bub3 sm wa-go" target="_blank" rel="noopener" href="${waUrl('היי, אשמח לשמוע איך אתם עובדים עם '+t)}"><span class="b3t">לשאול על ${t} בווטסאפ</span></a>`;
  pan.setAttribute('aria-labelledby','nt'+k);
  if(G){G.fromTo(pan.children,{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:.5,stagger:.05,ease:'expo.out'});
   G.fromTo(pan.querySelectorAll('.tk path'),{strokeDashoffset:1},{strokeDashoffset:0,duration:.35,stagger:.14,delay:.2,ease:'power2.out'})}};
 const pick=(k,focus)=>{if(k===cur)return;cur=k;
  rows.forEach((r,i)=>{const on=i===k;r.classList.toggle('on',on);r.setAttribute('aria-selected',on);r.tabIndex=on?0:-1});
  if(narrow.matches)rows[k].parentElement.after(pan);else if(pan.parentElement!==nx)nx.append(pan);
  fill(k);if(focus)rows[k].focus()};
 rows.forEach((r,k)=>{r.addEventListener('click',()=>pick(k));
  let t=0;if(fine){r.addEventListener('pointerenter',()=>{t=setTimeout(()=>pick(k),110)});r.addEventListener('pointerleave',()=>clearTimeout(t))}
  r.addEventListener('keydown',e=>{const m={ArrowDown:1,ArrowUp:-1,ArrowLeft:1,ArrowRight:-1}[e.key];if(m){e.preventDefault();pick((k+m+N.length)%N.length,true)}})});
 narrow.addEventListener('change',()=>{const k=cur;cur=-1;pick(k)});
 pick(0)}

/* refund check: five yes/no questions, then a plain answer and a ready WhatsApp message */
{const Q=[['בשש השנים האחרונות עבדתם חלק מהשנה בלבד?','למשל: התחלתם או סיימתם עבודה באמצע השנה, או הייתם בחל״ת.',2],
 ['החלפתם מקום עבודה, או עבדתם בשתי עבודות באותה שנה?','שני מעסיקים באותה שנה הם סיבה נפוצה לניכוי מס עודף.',2],
 ['תרמתם לעמותה מוכרת, מעל 200 ₪ בשנה?','על תרומה לעמותה עם אישור לפי סעיף 46 מגיע זיכוי.',1],
 ['יש לכם תואר אקדמי שסיימתם בשנים האחרונות?','סיום תואר או לימודי מקצוע מזכה בנקודות זיכוי.',1],
 ['משכתם כספים מקופת גמל, פיצויים או פנסיה?','משיכה כזו מנוכה לעתים במס גבוה מהנדרש.',2]];
 const box=$('#quiz');let k=0,ans=[];
 const bar=()=>`<div class="qbar">${Q.map((_,i)=>`<i class="${i<k?'done':i===k?'on':''}"></i>`).join('')}</div>`;
 const step=()=>{if(k>=Q.length)return result();const [q,h]=Q[k];
  box.innerHTML=`${bar()}<p class="qn">שאלה ${k+1} מתוך ${Q.length}</p><p class="qq">${q}</p><p class="qhint">${h}</p><div class="qa"><button type="button" class="y" data-v="1">כן</button><button type="button" data-v="0">לא</button></div>`;
  if(G)G.from(box.querySelectorAll('.qq,.qhint,.qa button'),{y:14,autoAlpha:0,duration:.5,stagger:.06,ease:'expo.out'});box.querySelector('.qa button').focus({preventScroll:true})};
 const result=()=>{const sc=ans.reduce((s,v,i)=>s+(v?Q[i][2]:0),0);const yes=Q.filter((_,i)=>ans[i]).map(x=>x[0].replace('?',''));
  const lv=sc>=3?['hi','שווה לבדוק','יש כאן כמה סיבות נפוצות להחזר מס. בדיקה של השנים הפתוחות תגיד אם ובכמה.']:sc>=1?['mid','ייתכן','יש סיבה אחת לפחות. ייתכן שמגיע לכם החזר קטן, ושווה בדיקה קצרה.']:['lo','כנראה שלא','מהתשובות לא עולה סיבה נפוצה להחזר. אם יש לכם הכנסות נוספות, עדיין אפשר לשאול.'];
  const msg=`היי, עשיתי את בדיקת ההחזר באתר. ${yes.length?'עניתי כן על: '+yes.join('; ')+'.':'עניתי לא על כל השאלות.'} אשמח לבדיקה.`;
  box.innerHTML=`${bar()}<div class="qres"><span class="badge2 ${lv[0]}">${lv[1]}</span><h3>${lv[2]}</h3>${yes.length?`<ul>${yes.map(y=>`<li>${y}</li>`).join('')}</ul>`:''}<div class="row"><a class="btn wab" target="_blank" rel="noopener" href="${waUrl(msg)}"><span class="ar"><svg class="ic"><use href="#i-message-circle"/></svg></span>שלחו לנו את התשובות</a><button type="button" class="again">להתחיל מחדש</button></div><p class="fine">בדיקה כללית, לא ייעוץ. התשובה הסופית רק אחרי שעוברים על התיק.</p></div>`;
  if(G){G.from(box.querySelectorAll('.qres>*'),{y:16,autoAlpha:0,duration:.6,stagger:.08,ease:'expo.out'});if(sc>=3)confetti(box)}};
 box.addEventListener('click',e=>{const b=e.target.closest('.qa button');if(b){ans[k]=b.dataset.v==='1';k++;step();return}if(e.target.closest('.again')){k=0;ans=[];step()}});
 step()}

/* legal dialogs */
document.addEventListener('click',e=>{const b=e.target.closest('[data-dlg]');if(!b)return;const d=document.getElementById(b.dataset.dlg);if(d&&d.showModal)d.showModal()});

/* confetti in the brand colors */
function confetti(root){return;const cs=['#FFC83D','#FF5A3C','#2A4BA0','#25D366','#8DB3F2'];for(let k=0;k<26;k++){const c=document.createElement('i');c.className='cf';c.style.background=cs[k%5];root.appendChild(c);
 G.fromTo(c,{x:0,y:0,opacity:1,rotate:0},{x:(Math.random()-.5)*320,y:-120-Math.random()*180,rotate:(Math.random()-.5)*720,duration:.9,ease:'power3.out',onComplete:()=>G.to(c,{y:'+=300',opacity:0,duration:1.2,ease:'power1.in',onComplete:()=>c.remove()})})}}

/* accessibility panel */
{const b=$('#axBtn'),p=$('#axp');b.addEventListener('click',e=>{e.stopPropagation();const o=!p.classList.contains('open');p.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
 document.addEventListener('click',e=>{if(!p.contains(e.target)){p.classList.remove('open');b.setAttribute('aria-expanded',false)}});
 p.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;const on=x.getAttribute('aria-pressed')!=='true';x.setAttribute('aria-pressed',on);document.documentElement.classList.toggle(x.dataset.c,on)})}

/* floating chat: a short hint once */

