# -*- coding: utf-8 -*-
import re,urllib.parse as U
WA='https://wa.me/972584673711?text='
def wa(t): return WA+U.quote(t)
CHAT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>'
ST='''
<section class="st wrap" aria-label="המשרד במספרים"><ul class="rv">
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750"/></svg><b><span data-n="340">340</span></b><span class="l">לקוחות קבועים</span></li>
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.750 9.750 0 0 0-6.740 2.740L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg><b><span data-n="6">6</span> שנים</b><span class="l">בודקים אחורה</span></li>
  <li>'''+CHAT.replace('stroke-width="2"','stroke-width="1.7"')+'''<b>יום אחד</b><span class="l">ויש לכם תשובה</span></li>
</ul></section>
'''
FM='''
<section class="fm" id="form"><div class="wrap fm-g">
  <div><h2>אותו טופס 106. שתי קריאות.</h2>
  <p class="sub">הזיזו את הקו לצדדים. בצד אחד הטופס כמו שקיבלתם אותו, ובצד השני מה שדניאל מסמן בו.</p></div>
  <div style="display:grid">
  <div class="fm-b rv" id="fmB">
    <div class="fm-l fm-a" id="fmA"><div class="f-hd"><div><b>טופס 106</b><span>אישור שנתי על משכורת וניכויי מס</span></div><em>2024</em></div>
      <div class="f-row"><span>חודשי עבודה</span><b>7 מתוך 12</b><div class="f-mo" aria-hidden="true"><i class="x">1</i><i class="x">2</i><i class="x">3</i><i class="x">4</i><i class="x">5</i><i class="x">6</i><i class="x">7</i><i>8</i><i>9</i><i>10</i><i>11</i><i>12</i></div><p class="f-nt">חמישה חודשים בלי משכורת, והמס נוכה כאילו עבדתם כל השנה.</p></div>
      <div class="f-row"><span>מס הכנסה שנוכה</span><b><mark>16,620 ₪</mark></b><p class="f-nt">נוכה יותר מדי. חלק מזה חוזר.</p></div>
      <div class="f-row"><span>נקודות זיכוי</span><b><mark>2.25</mark></b><p class="f-nt">לא עודכנו אחרי הלידה.</p></div>
      <div class="f-row"><span>תרומות שדווחו</span><b><mark>0 ₪</mark></b><p class="f-nt">יש קבלות על 1,800 ₪. מגיע עליהן זיכוי של 35%.</p></div>
      <div class="f-sum"><span>הערכה ראשונית להחזר על 2024</span><b>כ־9,000 ₪</b></div></div>
    <div class="fm-l fm-p" id="fmP" aria-hidden="true"></div>
    <span class="fm-tag t1">מה אתם רואים</span><span class="fm-tag t2">מה דניאל רואה</span>
    <input class="fm-r" id="fmR" type="range" min="4" max="96" value="55" aria-label="להזיז את הקו בין הטופס הרגיל לטופס המסומן">
    <div class="fm-h"><i><svg viewBox="0 0 24 24" fill="none" stroke="#06100b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/></svg></i></div>
  </div>
  <p class="fm-n">טופס ומספרים לדוגמה.</p></div>
</div></section>
<div class="rule" aria-hidden="true"></div>
'''
def case(t,h,m,fs,rl,rv,q,qn):
    return '<article class="cs-c" data-t="%s"><h3>%s</h3><p class="cs-m">%s</p><ul class="cs-f">%s</ul><div class="cs-r"><span>%s</span><b>%s</b></div><p class="cs-q">%s<b>%s</b></p></article>'%(t,h,m,''.join('<li><i class="ckb"></i>%s</li>'%f for f in fs),rl,rv,q,qn)
CS='''
<section class="cs" id="cases">
  <div class="wrap"><h2>תיקים מהשנה האחרונה.</h2><p class="sub">ארבעה מקרים שחוזרים אצלי הרבה. החליקו בין התיקים.</p></div>
  <div class="cs-tr" id="csT">'''+\
 case('תיק 01 · שכירה','החליפה עבודה, ואף אחד לא בדק','מיכל, מעצבת. נבדקו השנים 2021 עד 2024.',['חודשיים בלי עבודה ב־2023','שני מעסיקים באותה שנה, בלי תיאום מס','תרומות שלא דווחו'],'החזר מס שהתקבל','₪<span data-n="6300">6,300</span>','חשבתי שאין לי מה לבדוק. שלחתי ארבעה טפסים בוואטסאפ וזהו.','מיכל ר׳')+\
 case('תיק 02 · עצמאי','שנה ראשונה כעצמאי','אורי, נגר. פתח תיק לבד, כעוסק פטור.',['המחזור הצפוי היה גבוה מהתקרה של עוסק פטור','עברנו לעוסק מורשה בזמן','המקדמות הותאמו להכנסה בפועל'],'קנסות ואיחורים','<span data-n="0">0</span>','דניאל הסביר לי מה כל תשלום, ולמה. מאז אני לא מפחד ממעטפות.','אורי ב׳')+\
 case('תיק 03 · משפחה','שיחה אחת לפני שמוכרים דירה','משפחה מרמת גן. דירה שנייה שעברה בירושה.',['בדקנו את המס לפני החתימה, לא אחריה','סידרנו את המסמכים שרשות המסים מבקשת','הדיווח הוגש בזמן'],'משך הטיפול','<span data-n="3">3</span> שבועות','התקשרנו יומיים לפני החתימה. טוב שהתקשרנו.','רונית וגיל')+\
 case('תיק 04 · חברה','סטודיו עם שישה עובדים','חברה בע״מ. עברה אליי ממשרד גדול.',['הנהלת חשבונות ושכר במקום אחד','סיכום רבעוני בעמוד אחד','מענה ישיר, בלי פקידים באמצע'],'מעבר התיק לקח','<span data-n="2">2</span> שבועות','פעם ראשונה שאני פותחת דוח ומבינה מה כתוב בו.','תמר ל׳')+'''</div>
  <div class="cs-ctl"><button class="cs-ar" id="csP" type="button" aria-label="התיק הקודם"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button><div class="cs-d" id="csD" aria-hidden="true"></div><button class="cs-ar" id="csN" type="button" aria-label="התיק הבא"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button></div>
  <div class="wrap"><small>תיקים לדוגמה. באתר האמיתי יופיעו מקרים אמיתיים, בלי פרטים מזהים ובאישור הלקוחות.</small></div>
</section>
'''
MO=['ינו','פבר','מרץ','אפר','מאי','יוני','יולי','אוג','ספט','אוק','נוב','דצמ']
YR='''
<section class="yr" id="year"><div class="wrap yr-g">
  <div><h2>ככה נראית שנה אצלי.</h2><p class="sub">ארבע תחנות קבועות, כדי ששום דבר לא נופל עליכם בהפתעה.</p></div>
  <div class="yr-card rv" id="yrC">
    <div class="yr-top"><b class="yr-w" id="yrW">אוספים</b><span class="yr-now" id="yrNow">הרבעון הנוכחי</span></div>
    <div class="yr-line"><i class="yr-seg"></i><ol aria-hidden="true">'''+''.join('<li>%s</li>'%m for m in MO)+'''</ol></div>
    <ul class="yr-ul" id="yrUl" aria-live="polite"><li>המעסיקים מוסרים טופס 106 עד 31 במרץ</li><li>אישורים שנתיים מהבנק, מקופות הגמל ומהביטוח</li><li>סוגרים את הנהלת החשבונות של השנה שעברה</li></ul>
    <div class="yr-tabs" role="tablist" aria-label="רבעון"><button role="tab" aria-selected="true">ינו–מרץ</button><button role="tab" aria-selected="false">אפר–יוני</button><button role="tab" aria-selected="false">יולי–ספט</button><button role="tab" aria-selected="false">אוק–דצמ</button></div>
  </div>
</div></section>

<section class="inc" id="price"><div class="inc-st" aria-hidden="true">מחיר<br>סגור<small>מראש · בכתב</small></div><div class="inc-in">
  <div><h2>מה כלול במחיר.</h2><p class="sub">המחיר נסגר מראש ובכתב. ככה יודעים מה בפנים ומה לא.</p></div>
  <div class="inc-g rv">
    <div class="inc-y"><h3>כלול</h3><ul><li><i class="ckb"></i>שיחות טלפון ווואטסאפ</li><li><i class="ckb"></i>הדוח השנתי</li><li><i class="ckb"></i>דיווחים שוטפים למע״מ ולמס הכנסה</li><li><i class="ckb"></i>סיכום רבעוני בעמוד אחד</li><li><i class="ckb"></i>מענה למכתבים מהרשויות</li></ul></div>
    <div class="inc-n"><h3>בנפרד</h3><ul><li>דיון שומה</li><li>דוחות של שנים קודמות</li><li>עסקה חד־פעמית, כמו מכירת דירה</li></ul></div>
    <p class="inc-f">דוגמה. כל משרד קובע מה כלול אצלו.</p>
  </div>
</div></section>
'''
def ring(n,f,l,suf=''):
    return '<div class="ring3" style="--f:%s"><div><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="45"/><circle class="fg" cx="50" cy="50" r="45" pathLength="1"/></svg><b><span><span data-n="%s">%s</span>%s</span></b></div><span>%s</span></div>'%(f,n,n,suf,l)
RINGS='<div class="rings">'+ring(16,.8,'שנים במקצוע')+ring(92,.92,'מהלקוחות נשארים גם בשנה הבאה','%')+ring(1,1,'רואה חשבון על התיק שלכם')+'</div>'
LT='''
<section class="lt" id="letter"><div class="lt-g">
  <div><h2>קיבלתם מכתב ממס הכנסה?</h2><p class="sub">לא צריך להילחץ. צלמו אותו ושלחו, ודניאל יגיד לכם מה כתוב שם ומה עושים.</p></div>
  <div class="lt-v" id="ltV" aria-hidden="true">
    <div class="lt-doc"><span class="stp">דחוף</span><b>הודעה</b><small>מס׳ 2026/4471</small><em></em><em></em><em class="s"></em><em></em><em></em><em class="s"></em><em></em><em class="s"></em><img id="ltI" alt=""></div>
    <div class="lt-env"></div><i class="lt-c c1"></i><i class="lt-c c2"></i><i class="lt-c c3"></i><i class="lt-c c4"></i><div class="lt-fl"></div>
    <div class="lt-bub"><b>דניאל אלון</b>ראיתי. זו בקשה למסמך חסר, לא חוב. אני מטפל בזה.</div>
  </div>
  <div>
    <div class="lt-ch" role="group" aria-label="מה קיבלתם"><button type="button" aria-pressed="true" data-k="מכתב ממס הכנסה">מכתב ממס הכנסה</button><button type="button" aria-pressed="false" data-k="דרישת תשלום">דרישת תשלום</button><button type="button" aria-pressed="false" data-k="הודעה מביטוח לאומי">ביטוח לאומי</button><button type="button" aria-pressed="false" data-k="מכתב שלא ברור לי מה כתוב בו">לא ברור לי מה זה</button></div>
    <div class="lt-b"><label class="btn b-ink" id="ltL"><input id="ltF" type="file" accept="image/*" capture="environment" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.500" r="3.500"/></svg><span id="ltLt">לצלם את המכתב</span></label><button class="btn b-hl" id="ltS" type="button" hidden>לשלוח בוואטסאפ</button><a class="btn b-line" id="ltW" href="#" target="_blank" rel="noopener">לכתוב בלי תמונה</a></div>
    <p class="lt-note" id="ltN">התמונה נשארת בטלפון עד שאתם שולחים.</p>
  </div>
</div></section>
'''
LINKS=[('#check','בדיקה מהירה'),('#calc','מחשבון מס'),('#form','טופס 106'),('#svc','מה אני עושה'),('#process','איך עובדים'),('#cases','תיקים לדוגמה'),('#year','שנה אצלי'),('#about','מי אני'),('#faq','שאלות')]

TC='''
<section class="tc" id="calc"><div class="wrap tc-g">
  <div><h2>כמה מס שילמתם ביתר?</h2><p class="sub">לא עבדתם שנה מלאה? הזיזו את שני הסרגלים ותראו כמה מס נוכה לכם, וכמה באמת מגיע.</p></div>
  <div class="tc-card rv" id="tcC">
    <div class="tc-f"><div class="tc-l"><span>כמה חודשים עבדתם בשנה</span><b id="tcMv">7</b></div>
      <div class="tc-mo" role="group" aria-label="חודשי עבודה">'''+''.join('<button type="button" aria-label="%d חודשים">%d</button>'%(i,i) for i in range(1,13))+'''</div>
      <input class="tc-r" id="tcM" type="range" min="1" max="12" step="1" value="7" aria-label="חודשי עבודה בשנה"></div>
    <div class="tc-f"><div class="tc-l"><span>שכר ברוטו בחודש</span><b id="tcSv">₪18,000</b></div>
      <input class="tc-r" id="tcS" type="range" min="6000" max="40000" step="500" value="18000" aria-label="שכר ברוטו בחודש"></div>
    <div class="tc-o" aria-live="polite">
      <div class="tc-b"><div><span>המס שנוכה מהמשכורות</span><b id="tcW">₪15,200</b></div><i></i></div>
      <div class="tc-b t2"><div><span>המס על השנה כולה</span><b id="tcA">₪8,058</b></div><i></i></div>
      <div class="tc-s"><span>החזר משוער</span><b>₪<span id="tcR">7,140</span></b></div>
      <p class="tc-m" id="tcMsg">המעסיק ניכה מס כאילו תעבדו כל השנה. בפועל עבדתם 7 חודשים, אז חלק מהמס חוזר.</p>
      <a class="btn b-hl" id="tcWa" href="#" target="_blank" rel="noopener">לשלוח לדניאל לבדיקה</a>
    </div>
    <p class="tc-n">הערכה בלבד, לפי מדרגות המס של 2026 ו־2.25 נקודות זיכוי. בלי הכנסות אחרות כמו דמי אבטלה, ובלי זיכויים אישיים. הסכום המדויק נקבע רק אחרי בדיקת המסמכים.</p>
  </div>
</div></section>
'''
