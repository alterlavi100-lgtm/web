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
 addEventListener('scroll',()=>{const y=scrollY;hdr.classList.toggle('stuck',y>10);hdr.classList.toggle('hide',y>ly&&y>600&&!hdr.contains(document.activeElement));hdr.classList.toggle('under',!!sub&&sub.getBoundingClientRect().top<=1&&!hdr.contains(document.activeElement));ly=y;
  prog.style.transform=`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`},{passive:true});
 const dr=$('#drawer'),bg=$('#burger');const set=o=>{dr.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)$('#dx').focus();else bg.focus()};
 bg.addEventListener('click',()=>set(true));$('#dx').addEventListener('click',()=>set(false));
 dr.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&dr.classList.contains('open'))set(false)});}

/* section menu: the dark pill moves to the link of the section on screen; on a phone the row scrolls to keep it
   in view */
const sub=$('#sub');
{const links=$$('#sub a'),mk=$('#sub .mk'),ul=$('#sub ul');let curA=null;
 const xOf=a=>a.getBoundingClientRect().left-ul.getBoundingClientRect().left+ul.scrollLeft;
 const place=(a,now)=>{const to={x:xOf(a),width:a.offsetWidth,opacity:1};
  if(G&&!now&&!reduce)G.to(mk,{...to,duration:.55,ease:'expo.out'});else Object.assign(mk.style,{transform:`translateX(${to.x}px)`,width:to.width+'px',opacity:1})};
 const set=a=>{if(a===curA)return;const first=!curA;curA=a;links.forEach(l=>{l.classList.toggle('on',l===a);if(l===a)l.setAttribute('aria-current','true');else l.removeAttribute('aria-current')});
  place(a,first);const left=xOf(a)-(ul.clientWidth-a.offsetWidth)/2;ul.scrollTo({left,behavior:reduce?'auto':'smooth'})};
 if(G)G.set(mk,{x:0});
 const secs=links.map(l=>$(l.getAttribute('href'))).filter(Boolean);
 const io2=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const a=links.find(l=>l.getAttribute('href')==='#'+e.target.id);if(a)set(a)}})},{rootMargin:'-40% 0px -55% 0px'});
 secs.forEach(s=>io2.observe(s));
 addEventListener('resize',()=>curA&&place(curA,true))}

/* ask box in the hero: the question goes to WhatsApp as it was typed. Chips type themselves into the box, and
   the placeholder cycles through real questions */
{const f=$('#ask'),inp=$('#askIn'),Q=['מגיע לי החזר מס?','צריך לפתוח עוסק מורשה?','אפשר להוריד את המקדמות?','מה מוכר כהוצאה ברכב?','קיבלתי מכתב ממס הכנסה, מה עושים?'];
 f.addEventListener('submit',e=>{e.preventDefault();const q=inp.value.trim();open(waUrl(q?'היי, יש לי שאלה: '+q:'היי, יש לי שאלה'),'_blank','noopener');inp.value=''});
 let typing=0;const typeIn=t=>{const id=++typing;inp.value='';let i=0;const tick=()=>{if(id!==typing)return;inp.value=t.slice(0,++i);if(i<t.length)setTimeout(tick,reduce?0:28);else inp.focus()};tick()};
 $$('.chips2 button',f).forEach(b=>b.addEventListener('click',()=>typeIn(b.textContent)));
 if(!reduce){let k=0;setInterval(()=>{if(document.activeElement===inp||inp.value)return;k=(k+1)%Q.length;inp.placeholder='למשל: '+Q[k]},2800)}}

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
 $('#dl').innerHTML=L.slice(0,6).map(([d,tag,t,s],k)=>{const days=Math.round((d-now)/864e5);return `<li class="dc${k===0?' first':''}"><div class="top"><svg class="cd" viewBox="0 0 48 48" aria-hidden="true"><circle class="tr" cx="24" cy="24" r="20"/><circle class="pr" cx="24" cy="24" r="20" pathLength="1" style="--p:${Math.max(.06,1-Math.min(1,days/75)).toFixed(3)}"/></svg><span class="day num">${d.getDate()}</span><span class="mo">${M[d.getMonth()]}<small>${days<=0?'היום':days===1?'מחר':'בעוד '+days+' ימים'}</small></span></div><span class="t">${tag}</span><h4>${t}</h4><p>${s}</p><a class="rem" target="_blank" rel="noopener" href="${waUrl('היי, אשמח לתזכורת לפני '+t)}"><span class="i"><svg class="ic"><use href="#i-bell"/></svg></span><span>תזכורת בווטסאפ</span></a></li>`}).join('');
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
 /* one small live document per field, at the top of the sheet */
 const FIG=[
 `<div class="fg inv"><div class="ih"><b>INVOICE</b><span class="num">#1042</span></div><div class="ir"><span>Product design · Nov</span><b class="num">$4,200.00</b></div><div class="iconv"><span>לפי השער היציג</span><b class="num" dir="ltr" data-to="15330" data-pre="₪">₪15,330</b></div><span class="fstamp">מע״מ 0%</span></div>`,
 `<div class="fg plan"><svg viewBox="0 0 280 120" aria-hidden="true"><rect class="w" x="2" y="2" width="276" height="116" rx="3"/><path class="w" d="M100 2V70M100 92V118M2 60H100M190 2V40M190 62V118M100 70H190"/><rect class="rm" x="190" y="2" width="88" height="116"/><text x="234" y="56" text-anchor="middle">קליניקה</text><text class="pc2" x="234" y="80" text-anchor="middle">25%</text><text class="lb" x="51" y="34" text-anchor="middle">סלון</text><text class="lb" x="51" y="92" text-anchor="middle">מטבח</text><text class="lb" x="145" y="40" text-anchor="middle">שינה</text></svg><span class="cap">מהחשמל, הארנונה והשכירות מוכרים כהוצאה</span></div>`,
 `<div class="fg post"><div class="pt"><i></i><b>studio.noa</b></div><div class="pimg"><svg class="ic"><use href="#i-camera"/></svg></div><p class="pcap">תודה ל־<b>@lumixil</b> על המצלמה החדשה!</p><svg class="ring" viewBox="0 0 200 60" aria-hidden="true"><path pathLength="1" d="M190 22C176 6 40 4 14 16 0 24 4 44 30 50c50 10 140 8 160-6 10-8 6-20-12-26"/></svg><span class="eq">= הכנסה</span></div>`,
 `<div class="fg cert"><b class="ct">אישור על ניכוי מס במקור</b><div class="cr"><span>שם העוסק</span><span>אבי לוי, שיפוצים</span></div><div class="cr"><span>בתוקף עד</span><span class="num">31.03.2027</span></div><div class="cl"></div><div class="cl s"></div><span class="cst">בתוקף</span></div>`,
 `<div class="fg stock"><div class="bx"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="sc2"><small>ספירת מלאי, 31.12</small><b class="num" data-to="214" data-suf=" יח׳">214 יח׳</b><span>עלות המלאי משנה את הרווח</span></div></div>`,
 `<div class="fg rent"><div class="ro"><span>מסלול 10%</span><i></i></div><div class="ro"><span>פטור</span><i></i></div><div class="ro"><span>מסלול רגיל</span><i></i></div><svg class="hop" viewBox="0 0 120 44" aria-hidden="true"><path pathLength="1" d="M10 24C10 8 100 4 110 20c6 14-60 22-96 14C4 32 6 26 10 24"/></svg><span class="cap">בודקים מחדש כל שנה</span></div>`];
 const playFig=(k)=>{const f=pan.querySelector('.fg');if(!f||!G)return;const tl=G.timeline({delay:.25});
  const count=(el,dur)=>{const o={v:0},to=+el.dataset.to,pre=el.dataset.pre||'',suf=el.dataset.suf||'';tl.to(o,{v:to,duration:dur,ease:'power2.out',onUpdate:()=>{el.textContent=pre+Math.round(o.v).toLocaleString('en-US')+suf}},'<')};
  if(k===0){tl.from(f.querySelectorAll('.ih,.ir'),{y:8,autoAlpha:0,stagger:.1,duration:.4}).from(f.querySelector('.iconv'),{autoAlpha:0,duration:.3});count(f.querySelector('.iconv b'),1.2);
   tl.fromTo(f.querySelector('.fstamp'),{scale:2.2,autoAlpha:0,rotate:-24},{scale:1,autoAlpha:1,rotate:-10,duration:.3,ease:'power4.in'}).to(f,{x:2,duration:.05,yoyo:true,repeat:3,clearProps:'x'})}
  if(k===1){tl.fromTo(f.querySelectorAll('.w'),{strokeDasharray:'0 900'},{strokeDasharray:'900 0',duration:1,ease:'power2.inOut'}).fromTo(f.querySelector('.rm'),{scaleY:0,transformOrigin:'50% 100%'},{scaleY:1,duration:.7,ease:'expo.out'},'-=.2').from(f.querySelectorAll('text,.cap'),{autoAlpha:0,duration:.4,stagger:.06},'-=.3')}
  if(k===2){tl.from(f.querySelectorAll('.pt,.pimg,.pcap'),{y:10,autoAlpha:0,stagger:.1,duration:.45}).fromTo(f.querySelector('.ring path'),{strokeDashoffset:1},{strokeDashoffset:0,duration:.7,ease:'power2.inOut'},'+=.1').fromTo(f.querySelector('.eq'),{autoAlpha:0,x:-10},{autoAlpha:1,x:0,duration:.4,ease:'back.out(2)'})}
  if(k===3){tl.from(f.querySelectorAll('.ct,.cr,.cl'),{y:8,autoAlpha:0,stagger:.08,duration:.4}).fromTo(f.querySelector('.cst'),{scale:2.4,autoAlpha:0,rotate:-30},{scale:1,autoAlpha:.92,rotate:-12,duration:.3,ease:'power4.in'},'+=.1').to(f,{y:2,duration:.05,yoyo:true,repeat:3,clearProps:'y'})}
  if(k===4){tl.from(f.querySelectorAll('.bx i'),{y:-90,autoAlpha:0,duration:.6,stagger:.09,ease:'bounce.out'}).from(f.querySelector('.sc2'),{autoAlpha:0,x:10,duration:.4},'-=.3');count(f.querySelector('.sc2 b'),1)}
  if(k===5){const hop=f.querySelector('.hop'),ro=[...f.querySelectorAll('.ro')];tl.from(ro,{x:16,autoAlpha:0,stagger:.08,duration:.4}).set(hop,{autoAlpha:1});
   [0,1,2,0].forEach((r,j)=>{tl.set(hop,{y:ro[r].offsetTop-4}).fromTo(hop.querySelector('path'),{strokeDashoffset:1},{strokeDashoffset:0,duration:.45,ease:'power2.out'}).call(()=>ro.forEach((x,q)=>x.classList.toggle('on',q===r&&j===3)))});
   tl.from(f.querySelector('.cap'),{autoAlpha:0,duration:.4})}};

 list.innerHTML=N.map(([t,w],k)=>`<li role="presentation"><button type="button" role="tab" id="nt${k}" aria-controls="npan" aria-selected="${!k}" tabindex="${k?-1:0}" class="nrow${k?'':' on'}"><span class="nm">${t}</span><span class="nw2">${w}</span></button></li>`).join('');
 const rows=$$('.nrow',list);let cur=-1,cur0=-1;
 const narrow=matchMedia('(max-width:900px)');
 const fill=k=>{const [t,,L,trap]=N[k];
  pan.innerHTML=`${FIG[k]}<h3>${t}</h3><p class="nlab">מה אנחנו בודקים אצלכם</p><ul class="nchk">${L.map(x=>`<li>${TK}<span>${x}</span></li>`).join('')}</ul><div class="ntrap"><p class="nlab">הטעות שאנחנו רואים הכי הרבה</p><p>${trap}</p></div><a class="bub3 sm wa-go" target="_blank" rel="noopener" href="${waUrl('היי, אשמח לשמוע איך אתם עובדים עם '+t)}"><span class="b3t">לשאול על ${t} בווטסאפ</span></a>`;
  pan.setAttribute('aria-labelledby','nt'+k);
  if(G){G.fromTo([...pan.children].slice(1),{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:.5,stagger:.05,delay:.1,ease:'expo.out'});
   G.fromTo(pan.querySelectorAll('.nchk .tk path'),{strokeDashoffset:1},{strokeDashoffset:0,duration:.35,stagger:.14,delay:.5,ease:'power2.out'});playFig(k)}};
 const pick=(k,focus)=>{if(k===cur)return;cur=k;
  rows.forEach((r,i)=>{const on=i===k;r.classList.toggle('on',on);r.setAttribute('aria-selected',on);r.tabIndex=on?0:-1});
  if(narrow.matches)rows[k].parentElement.after(pan);else if(pan.parentElement!==nx)nx.append(pan);
  if(G&&cur0>=0&&!narrow.matches){G.killTweensOf(pan);G.timeline().to(pan,{rotateY:-70,autoAlpha:.4,duration:.2,ease:'power2.in'}).call(()=>fill(k)).fromTo(pan,{rotateY:70,autoAlpha:.4},{rotateY:0,autoAlpha:1,duration:.6,ease:'expo.out'})}
  else fill(k);cur0=k;if(focus)rows[k].focus()};
 rows.forEach((r,k)=>{r.addEventListener('click',()=>pick(k));
  let t=0;if(fine){r.addEventListener('pointerenter',()=>{t=setTimeout(()=>pick(k),110)});r.addEventListener('pointerleave',()=>clearTimeout(t))}
  r.addEventListener('keydown',e=>{const m={ArrowDown:1,ArrowUp:-1,ArrowLeft:1,ArrowRight:-1}[e.key];if(m){e.preventDefault();pick((k+m+N.length)%N.length,true)}})});
 narrow.addEventListener('change',()=>{const k=cur;cur=-1;pick(k)});
 pick(0);window.whoReplay=()=>{const k=cur;fill(k)}}

/* refund check: five yes/no questions, then a plain answer and a ready WhatsApp message */
{const Q=[['בשש השנים האחרונות עבדתם חלק מהשנה בלבד?','למשל: התחלתם או סיימתם עבודה באמצע השנה, או הייתם בחל״ת.',2],
 ['החלפתם מקום עבודה, או עבדתם בשתי עבודות באותה שנה?','שני מעסיקים באותה שנה הם סיבה נפוצה לניכוי מס עודף.',2],
 ['תרמתם לעמותה מוכרת, מעל 200 ₪ בשנה?','על תרומה לעמותה עם אישור לפי סעיף 46 מגיע זיכוי.',1],
 ['יש לכם תואר אקדמי שסיימתם בשנים האחרונות?','סיום תואר או לימודי מקצוע מזכה בנקודות זיכוי.',1],
 ['משכתם כספים מקופת גמל, פיצויים או פנסיה?','משיכה כזו מנוכה לעתים במס גבוה מהנדרש.',2]];
 const box=$('#quiz');let k=0,ans=[];
 /* the dark card next to the questions counts the yes answers with a rolling number (NumberFlow when it has
    loaded, plain text until then) and colours one segment per answer */
 const rN=$('#rN'),segs=$$('#rSeg i');let flow=null;
 const cheer=b=>{if(!G||reduce)return;const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  for(let i=0;i<12;i++){const e=document.createElement('i');e.className='burst';const coin=i%3===0;e.innerHTML=coin?'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#FFC83D" stroke="#13285A" stroke-width="1.6"/></svg>':'<svg viewBox="0 0 30 24"><path d="M2.5 13.5c2.2 1.4 4.3 3.6 6.1 7.2C12.6 12 19 5.2 27.5 2" fill="none" stroke="#FF5A3C" stroke-width="4" stroke-linecap="round"/></svg>';
   Object.assign(e.style,{left:cx-10+'px',top:cy-10+'px'});document.body.append(e);const a=Math.random()*Math.PI*2,dist=60+Math.random()*90;
   G.to(e,{x:Math.cos(a)*dist,y:Math.sin(a)*dist-40,rotate:(Math.random()-.5)*300,duration:.9,ease:'power3.out'});G.to(e,{y:'+=70',autoAlpha:0,duration:.6,delay:.55,ease:'power1.in',onComplete:()=>e.remove()})}
  const big=$('.rbig');if(big){const p=document.createElement('span');p.className='plus1';p.textContent='+1';big.style.position='relative';big.append(p);G.fromTo(p,{x:0,y:0,autoAlpha:0,scale:.6},{y:-60,autoAlpha:1,scale:1.1,duration:.5,ease:'back.out(2)'});G.to(p,{y:-100,autoAlpha:0,duration:.6,delay:.6,onComplete:()=>p.remove()})}};
 const tally=()=>{const n=ans.filter(Boolean).length;if(flow)flow.update(n);else rN.textContent=n;
  segs.forEach((g,i)=>g.className=i<ans.length?(ans[i]?'y':'n'):'')};
 if(window.customElements)customElements.whenDefined('number-flow').then(()=>{flow=document.createElement('number-flow');flow.className='num';flow.update(ans.filter(Boolean).length);rN.replaceWith(flow)});
 const bar=()=>`<div class="qbar">${Q.map((_,i)=>`<i class="${i<k?'done':i===k?'on':''}"></i>`).join('')}</div>`;
 const step=()=>{if(k>=Q.length)return result();const [q,h]=Q[k];
  box.innerHTML=`${bar()}<p class="qn">שאלה ${k+1} מתוך ${Q.length}</p><p class="qq">${q}</p><p class="qhint">${h}</p><div class="qa"><button type="button" class="y" data-v="1">כן</button><button type="button" data-v="0">לא</button></div>`;
  if(G)G.from(box.querySelectorAll('.qq,.qhint,.qa button'),{y:14,autoAlpha:0,duration:.5,stagger:.06,ease:'expo.out'});box.querySelector('.qa button').focus({preventScroll:true})};
 const result=()=>{const sc=ans.reduce((s,v,i)=>s+(v?Q[i][2]:0),0);const yes=Q.filter((_,i)=>ans[i]).map(x=>x[0].replace('?',''));
  const lv=sc>=3?['hi','שווה לבדוק','יש כאן כמה סיבות נפוצות להחזר מס. בדיקה של השנים הפתוחות תגיד אם ובכמה.']:sc>=1?['mid','ייתכן','יש סיבה אחת לפחות. ייתכן שמגיע לכם החזר קטן, ושווה בדיקה קצרה.']:['lo','כנראה שלא','מהתשובות לא עולה סיבה נפוצה להחזר. אם יש לכם הכנסות נוספות, עדיין אפשר לשאול.'];
  const msg=`היי, עשיתי את בדיקת ההחזר באתר. ${yes.length?'עניתי כן על: '+yes.join('; ')+'.':'עניתי לא על כל השאלות.'} אשמח לבדיקה.`;
  box.innerHTML=`${bar()}<div class="qres"><span class="badge2 ${lv[0]}">${lv[1]}</span><h3>${lv[2]}</h3>${yes.length?`<ul>${yes.map(y=>`<li>${y}</li>`).join('')}</ul>`:''}<div class="row"><a class="btn wab" target="_blank" rel="noopener" href="${waUrl(msg)}"><span class="ar"><svg class="ic"><use href="#i-message-circle"/></svg></span>שלחו לנו את התשובות</a><button type="button" class="again">להתחיל מחדש</button></div><p class="fine">בדיקה כללית, לא ייעוץ. התשובה הסופית רק אחרי שעוברים על התיק.</p></div>`;
  if(G){G.from(box.querySelectorAll('.qres>*'),{y:16,autoAlpha:0,duration:.6,stagger:.08,ease:'expo.out'});if(sc>=3)confetti(box)}};
 box.addEventListener('click',e=>{const b=e.target.closest('.qa button');if(b){ans[k]=b.dataset.v==='1';if(ans[k])cheer(b);k++;tally();step();return}if(e.target.closest('.again')){k=0;ans=[];tally();step()}});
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

