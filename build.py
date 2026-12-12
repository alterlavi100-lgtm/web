# בונה את index.html מתוך קבצי המקור בתיקייה src/
# הרצה: python3 build.py
import os
ROOT=os.path.dirname(os.path.abspath(__file__))
os.chdir(os.path.join(ROOT,'src'))
sprite=open('icons.svg',encoding='utf-8').read().strip()
badge='<symbol id="badge" viewBox="0 0 40 40"><path d="M20 2.5l4.1 3 5-.4 1.9 4.7 4.6 2-.4 5 3 4.1-3 4.1.4 5-4.6 2-1.9 4.7-5-.4-4.1 3-4.1-3-5 .4-1.9-4.7-4.6-2 .4-5-3-4.1 3-4.1-.4-5 4.6-2 1.9-4.7 5 .4z" fill="#FF5A3C"/><path d="M12.5 20.5l5 5 10-11" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>'
r=lambda f:open(f,encoding='utf-8').read()
head='''<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>מאזן · רואי חשבון</title>
<meta name="description" content="משרד רואי חשבון לעצמאים ולעסקים קטנים: מע״מ, דוחות שנתיים, החזרי מס ומישהו שבאמת עונה. אתר לדוגמה.">
<meta name="theme-color" content="#13285A">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"AccountingService","name":"מאזן · רואי חשבון","description":"משרד רואי חשבון לעצמאים ולעסקים קטנים: הנהלת חשבונות, מע״מ, דוחות שנתיים, החזרי מס וייצוג מול הרשויות.","telephone":"+972-58-467-3711","areaServed":"IL","address":{"@type":"PostalAddress","addressLocality":"תל אביב","addressCountry":"IL"},"openingHours":"Su-Th 08:00-18:00","knowsLanguage":"he"}</script>
<meta property="og:title" content="מאזן · רואי חשבון"><meta property="og:description" content="רואה חשבון שעונה לכם. מע״מ, דוחות והחזרי מס לעצמאים ולעסקים קטנים."><meta property="og:type" content="website"><meta property="og:locale" content="he_IL">

<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
'''+r('a.css')+'''
</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">'''+badge+sprite+'''</svg>
'''+r('b.html')+'''
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/SplitText.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/Flip.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/motion@12.23.12/dist/motion.js"></script>
<script src="https://cdn.jsdelivr.net/npm/rough-notation@0.5.1/lib/rough-notation.iife.js"></script>
<script>
'''+r('c.js')+'\n'+r('d.js')+'\n'+r('e.js')+'\n'+r('f.js')+'''
</script>
</body>
</html>
'''
import re,json
qs=re.findall(r'<summary>(.*?)<span class="pl">.*?</summary><p>(.*?)</p>',head,re.S)
faq={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q.strip(),"acceptedAnswer":{"@type":"Answer","text":re.sub('<[^>]+>','',ans).strip()}} for q,ans in qs]}
head=head.replace('</head>','<script type="application/ld+json">'+json.dumps(faq,ensure_ascii=False)+'</script>\n</head>',1)
open(os.path.join(ROOT,'index.html'),'w',encoding='utf-8').write(head)
