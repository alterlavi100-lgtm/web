# -*- coding: utf-8 -*-
import re,sys
sys.path.insert(0,'/home/claude/v2')
from sec import *
src=open('/home/claude/v2/base.html',encoding='utf8').read()
s=src
def rep(a,b,n=1):
    global s
    assert s.count(a)>=1,('missing',a[:60])
    if n: assert s.count(a)==n,(s.count(a),a[:60])
    s=s.replace(a,b)
# fonts
rep('family=Rubik:wght@500;700;800;900&display=swap','family=Rubik:wght@500;700;800;900&family=Playpen+Sans+Hebrew:wght@500&display=swap')
# css
rep('@media (prefers-reduced-motion:reduce){*,*::before',open('/home/claude/v2/add.css',encoding='utf8').read()+open('/home/claude/v2/look.css',encoding='utf8').read()+open('/home/claude/v2/fx.css',encoding='utf8').read()+open('/home/claude/v2/r5.css',encoding='utf8').read()+open('/home/claude/v2/r6.css',encoding='utf8').read()+open('/home/claude/v2/r7.css',encoding='utf8').read()+open('/home/claude/v2/r8.css',encoding='utf8').read()+open('/home/claude/v2/r9.css',encoding='utf8').read()+'\n@media (prefers-reduced-motion:reduce){*,*::before')
# header pill + menus
PILL='<a class="hw" href="'+wa('היי דניאל, אשמח לקבוע פגישת היכרות.')+'" target="_blank" rel="noopener">'+CHAT+'וואטסאפ</a>'
i=s.index('<button class="a11y-b"');j=s.index('</button>',i)+9;A11=s[i:j];s=s[:i]+s[j:]
rep('<i class="prog"></i><button class="burger"',A11+PILL+'<i class="prog"></i><button class="burger"')
nav=''.join('<a href="%s">%s</a>'%l for l in LINKS)
old='<a href="#check">בדיקה מהירה</a><a href="#svc">מה אני עושה</a><a href="#process">איך עובדים</a><a href="#about">מי אני</a><a href="#faq">שאלות</a>'
dnav=''.join('<a href="%s">%s</a>'%l for l in LINKS if l[0] in('#check','#calc','#svc','#cases','#about','#faq'))
i=s.index(old);s=s[:i]+dnav+s[i+len(old):]
rep(old,''.join('<a href="%s">%s</a>'%l for l in LINKS if l[0]!='#process'))
# sections
rep('<section class="ck" id="check">',ST+TC+'\n<section class="ck" id="check">')
rep('<section class="svc" id="svc">',FM+'\n<section class="svc" id="svc">')
rep('<section class="band" aria-hidden="true">',CS+'\n<section class="band" aria-hidden="true">')
rep('<section class="about" id="about">',YR+'\n<section class="about" id="about">')
rep('<ul class="prin">',RINGS+'<ul class="prin">')
rep('<section class="faq" id="faq">',LT+'\n<section class="faq" id="faq">')
# footer
PH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1.900.4 1.800.7 2.700a2 2 0 0 1-.5 2.100L8 9.800a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.3 1.800.6 2.700.7a2 2 0 0 1 1.700 2z"/></svg>'
FT='<footer>\n  <nav class="ft-n" aria-label="ניווט בסוף הדף">'+''.join('<a href="%s">%s</a>'%l for l in LINKS)+'</nav>\n  <div class="ft-c"><a class="btn b-linew" href="tel:0584673711">'+PH+'<span dir="ltr">058-467-3711</span></a><a class="ft-up" href="#top" aria-label="לראש העמוד"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></a></div>'
rep('<footer>',FT)
# bottom bar
ic=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'
DOCK='<nav class="dock" id="dock" aria-label="ניווט מהיר"><a href="#top" class="on">'+ic('<path d="M4 11l8-7 8 7"/><path d="M6 9.500V20h12V9.500"/>')+'ראשי</a><a href="#calc">'+ic('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>')+'מחשבון</a><a href="#svc">'+ic('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>')+'שירותים</a><a href="#faq">'+ic('<circle cx="12" cy="12" r="9"/><path d="M9.600 9.600a2.500 2.500 0 1 1 3.400 2.500c-.7.3-1 .8-1 1.500"/><path d="M12 16.800h.01"/>')+'שאלות</a><a class="wa" href="'+wa('היי דניאל, אשמח לקבוע פגישת היכרות.')+'" target="_blank" rel="noopener">'+CHAT+'וואטסאפ</a></nav>'
i=s.index('<nav class="dock" id="dock"');j=s.index('</nav>',i)+6;s=s[:i]+DOCK+s[j:]
# js
rep('if(!HAS)return;\ngsap.registerPlugin',open('/home/claude/v2/add.js',encoding='utf8').read()+open('/home/claude/v2/fx.js',encoding='utf8').read()+open('/home/claude/v2/r5.js',encoding='utf8').read()+open('/home/claude/v2/r6.js',encoding='utf8').read()+open('/home/claude/v2/r7.js',encoding='utf8').read()+'\nif(!HAS)return;\ngsap.registerPlugin')
rep("$$('main .sub, .ck-how","$$('main .sub, .fm-n, .cs small, .ck-how")
rep("gsap.fromTo(rw[0],{x:-140},{x:140","gsap.fromTo(rw[0],{x:0},{x:0")
rep("gsap.fromTo(rw[1],{x:140},{x:-140","gsap.fromTo(rw[1],{x:0},{x:0")
rep('<div class="rw" style="margin-top:32px">','<div class="rw">')
# opening + hero
rep('<div id="pre" aria-hidden="true"><b>מאזן</b></div>','<div id="pre" aria-hidden="true"><i class="pt"></i><i class="pb"></i><div class="pc"><b><span style="--i:0">מ</span><span style="--i:1">א</span><span style="--i:2">ז</span><span style="--i:3">ן</span></b><i class="pl"><u></u><u></u></i><small>רואה חשבון · רמת גן</small></div></div>')
rep("setTimeout(()=>pre.remove(),900)","setTimeout(()=>{pre.style.display='none';},900)")
rep("setTimeout(start,950)","setTimeout(start,2150)")
rep('<div class="ring"></div><div class="orb"><i></i><i></i></div>','<svg class="ledarch" id="ledA" aria-hidden="true"><path class="la1" pathLength="1"/><path class="la2" pathLength="1"/></svg>')
rep('<figure class="hp">','<p class="hrate"><span aria-hidden="true">★★★★★</span><b>4.9</b> בגוגל · 127 ביקורות</p>\n  <figure class="hp">')
rep('<div class="call" id="call" aria-hidden="true">','<div class="bankc" aria-hidden="true"><i>₪</i><span><b dir="ltr">+6,300 ₪</b><small>החזר מס נכנס לחשבון</small></span></div><div class="call" id="call" aria-hidden="true">')
rep('<p class="proof"><span aria-hidden="true">★★★★★</span> <b>4.9</b> בגוגל, 127 ביקורות<a href="#check">או לבדוק בחצי דקה מה רלוונטי לכם</a></p>','<p class="proof"><span class="pr"><span aria-hidden="true">★★★★★</span> <b>4.9</b> בגוגל, 127 ביקורות</span><a href="#check">או לבדוק בחצי דקה מה רלוונטי לכם</a><button class="rep" id="replay" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.700L3 8"/><path d="M3 3v5h5"/></svg>לנגן שוב את הפתיח</button></p>')
# v5: services teasers, faq, chat window, footer
SV={'החזרי מס':('לשכירים, עד שש שנים אחורה','<circle cx="8" cy="8" r="6"/><path d="M18.090 10.370A6 6 0 1 1 10.340 18"/><path d="M7 6h1v4"/>'),
 'דוח שנתי':('לעצמאים ולבעלי שליטה','<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h6M16 13H8M16 17H8M10 9H8"/>'),
 'הנהלת חשבונות':('קבלות מהנייד, סיכום כל רבעון','<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8H8M16 12H8M12 16H8"/>'),
 'פתיחת עסק':('פטור, מורשה או חברה','<path d="M3 9l1-5h16l1 5"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M10 20v-6h4v6"/>'),
 'ייעוץ לפני החלטה':('דירה, בונוס או משיכת קרן','<path d="M9 18h6M10 22h4"/><path d="M15.090 14c.180-.980.650-1.740 1.410-2.500A4.650 4.650 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .230 2.230 1.500 3.500.760.760 1.230 1.520 1.410 2.500"/>')}
for k,(t,d) in SV.items():
    rep('<span class="vt">%s</span>'%k,'<span class="vt"><i class="vi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg></i><span class="vtt">%s<small>%s</small></span></span>'%(d,k,t))
rep('<div class="qa"><button aria-expanded="false">כמה עולה פגישת היכרות?','<div class="qa open"><button aria-expanded="true">כמה עולה פגישת היכרות?')
i=s.index('<section class="faq" id="faq">');j=s.index('</div></section>',i)
s=s[:j]+'\n  <div class="faq-x rv"><div><b>יש לכם שאלה אחרת?</b><span>כתבו לדניאל. הוא עונה בעצמו.</span></div><a class="btn b-hl" href="'+wa('היי דניאל, יש לי שאלה.')+'" target="_blank" rel="noopener">לשאול בוואטסאפ</a></div>\n'+s[j:]
rep('<div class="rw"><div class="row"><div><div class="bub "><b>נועה</b>','<div class="wah" aria-hidden="true"><span class="av">ד</span><div><b>דניאל אלון · רו״ח</b><small>הודעות מלקוחות</small></div><i><u></u></i></div>\n  <div class="rw"><div class="row"><div><div class="bub "><b>נועה</b>')
rep('  <div class="wrap"><small>הודעות לדוגמה.','  <div class="waf" aria-hidden="true"><span>הודעה</span><i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></i></div>\n  <div class="wrap"><small>הודעות לדוגמה.')
rep('א׳–ה׳, 8:30–18:00<br>','א׳–ה׳, 8:30–18:00<br><span class="opn" id="opn"></span><br>')
# faq structured data for search
import json,html
qs=re.findall(r'<div class="qa[^"]*"><button aria-expanded="[a-z]+">([^<]+)<span class="pm"></span></button><div class="ans"><div><p>([^<]+)</p>',s)
assert len(qs)==6,len(qs)
rep('</head>','<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in qs]},ensure_ascii=False)+'</script>\n</head>')
# v7
rep('<section class="hero" id="hero"><div class="wrap hg">','<section class="hero" id="hero"><div class="hsp" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="wrap hg">')
rep('<div class="ck-send" id="ckSend">','<div class="ck-pv" aria-hidden="true"><div class="ck-pvh"><i>ד</i><b>דניאל אלון · רו״ח</b><small>ההודעה שלכם</small></div><div class="ck-pvb"><p id="ckPvT">ההודעה תיכתב כאן, לפי מה שתסמנו.</p></div></div>\n    <div class="ck-send" id="ckSend">')
rep("$('#ckWa').href='https://wa.me/972584673711?text='+encodeURIComponent('היי דניאל, סימנתי באתר:\\n'+on.map(l=>'• '+l.textContent.trim()).join('\\n'));","$('#ckWa').href='https://wa.me/972584673711?text='+encodeURIComponent('היי דניאל, סימנתי באתר:\\n'+on.map(l=>'• '+l.textContent.trim()).join('\\n'));const pv=$('#ckPvT');if(pv){pv.textContent=on.length?'היי דניאל, סימנתי באתר:\\n'+on.map(l=>'• '+l.textContent.trim()).join('\\n'):'ההודעה תיכתב כאן, לפי מה שתסמנו.';pv.classList.toggle('has',on.length>0);pv.classList.remove('bump');void pv.offsetWidth;pv.classList.add('bump');}")
rep('<span>טופס 106, קבלות, תלושים. מהנייד, בלי לסרוק.</span></div></li>','<span>טופס 106, קבלות, תלושים. מהנייד, בלי לסרוק.</span><small class="hh"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>גללו למטה</small></div></li>')
rep('<p class="sub">שיחה של 20 דקות, בלי התחייבות.</p>','<p class="sub">שיחה של 20 דקות, בלי התחייבות.</p><p><span class="opn"></span></p>')
# v8: share image
rep('<meta name="theme-color"','<meta property="og:image" content="https://web-git-maazan-v2-alterlavi100-2079.vercel.app/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">\n<meta name="theme-color"')
# v9: who strip, credentials, next steps
WHO=['שכירים','עצמאים','חברות בע״מ','פרילנסרים','משכירי דירות','עמותות','עסקים משפחתיים']
row=''.join('<span>%s</span>'%w for w in WHO)
rep('<section class="ck" id="check">','<div class="who"><p class="sr">המשרד עובד עם שכירים, עצמאים, חברות בע״מ, פרילנסרים, משכירי דירות, עמותות ועסקים משפחתיים.</p><div class="who-t" aria-hidden="true"><div>'+row+row+'</div><div>'+row+row+'</div></div></div>\n<section class="ck" id="check">')
BADGE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.400 2.200 3.200-.4.900 3.100 2.800 1.600-1.300 3 1.300 3-2.800 1.600-.900 3.100-3.200-.4L12 21l-2.400-2.200-3.200.4-.900-3.100-2.800-1.600 1.300-3-1.300-3 2.800-1.600.900-3.100 3.200.4Z"/><path d="M8.500 12l2.500 2.500 4.500-5"/></svg>'
i=s.index('<div class="sign io2">');j=s.index('</div>',s.index('</p>',i))+6
s=s[:j]+'<ul class="cred rv">'+''.join('<li>'+BADGE+t+'</li>' for t in ['רואה חשבון מוסמך','חבר לשכת רואי החשבון','מייצג רשום ברשות המסים'])+'</ul>'+s[j:]
i=s.index('<section class="final">');j=s.index('</section>',i)
s=s[:j]+'\n  <ol class="nx rv"><li><span><b>כותבים בוואטסאפ</b>שורה אחת מספיקה</span></li><li><span><b>דניאל חוזר אליכם</b>בתוך יום עבודה</span></li><li><span><b>שיחת היכרות</b>20 דקות, בלי עלות</span></li></ol>'+s[j:]
# v10: research pass
rep('<a href="#check">או לבדוק בחצי דקה מה רלוונטי לכם</a>','<a href="#calc">או לחשב בחצי דקה כמה מס שילמתם ביתר</a>')
rep('family=Assistant:wght@400;500;600;700&family=Rubik:wght@500;700;800;900','family=Assistant:wght@400;600;700&family=Rubik:wght@700;800;900')
rep('<title>מאזן | רו״ח דניאל אלון, רמת גן</title>','<title>רואה חשבון ברמת גן: החזרי מס ודוחות שנתיים | מאזן</title>')
rep('<meta name="description" content="אתר דוגמה לרואה חשבון: החזרי מס, דוחות שנתיים והנהלת חשבונות.">','<meta name="description" content="רו״ח דניאל אלון, רמת גן. החזרי מס לשכירים, דוחות שנתיים, הנהלת חשבונות ופתיחת עסק. מחיר סגור מראש, תשובה בתוך יום עבודה. אתר דוגמה.">\n<link rel="preload" as="image" href="img/portrait.webp" fetchpriority="high"><link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>')
rep("setTimeout(start,2150)","setTimeout(start,1900)")
rep('<p class="inc-f">דוגמה. כל משרד קובע מה כלול אצלו.</p>\n  </div>','<p class="inc-f">דוגמה. כל משרד קובע מה כלול אצלו.</p>\n  </div>\n  <div class="inc-x"><div class="prc rv"><h3>מחירון</h3><dl><div><dt>החזר מס לשכירים</dt><dd>15% מההחזר<small>אין החזר, אין תשלום</small></dd></div><div><dt>עוסק פטור</dt><dd>מ־190 ₪ לחודש</dd></div><div><dt>עוסק מורשה</dt><dd>מ־490 ₪ לחודש</dd></div><div><dt>חברה בע״מ</dt><dd>מ־1,400 ₪ לחודש</dd></div></dl><p>מחירים לדוגמה, לפני מע״מ. כל משרד מזין את שלו.</p></div><div class="plg rv"><h3>שלוש התחייבויות, בכתב</h3><ol><li><div><b>המחיר לא משתנה באמצע השנה</b><span>מה שסגרנו הוא מה שמשלמים.</span></div></li><li><div><b>תשובה בתוך יום עבודה</b><span>בטלפון או בוואטסאפ, ממני.</span></div></li><li><div><b>טעות שלי, התיקון עליי</b><span>בלי חיוב נוסף ובלי ויכוח.</span></div></li></ol></div></div>')
rep('היום רוב מי שמגיע אליי מגיע מהמלצה, ונשאר.</p>','היום רוב מי שמגיע אליי מגיע מהמלצה, ונשאר.</p>\n    <p class="p3">מחוץ למשרד אני אבא לשתי בנות, ורץ בפארק הלאומי לפני שהיום מתחיל.</p>')
# palette: old yellow / navy literals
for a,b in [('rgba(255,216,74','rgba(134,239,180'),('#ffe24a','#86efb4'),('%23ffd84a','%2386efb4'),('#d4b106','#1faa6b'),('content="#0b0f1e"','content="#06100b"'),('#0c1020','#08130d')]:
    s=s.replace(a,b)
s=s.replace('אתר דוגמה, השמות והנתונים להמחשה.','אתר דוגמה. השמות, המספרים, התיקים וההודעות להמחשה בלבד.')
open('/home/claude/web/index.html','w',encoding='utf8').write(s)
print(len(src),'->',len(s))
