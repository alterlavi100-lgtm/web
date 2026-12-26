/* v2: reveal, count-up, form compare, example files, year, letter, bottom bar */
(function(){
  const rvo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');rvo.unobserve(e.target);}}),{rootMargin:'0px 0px -10% 0px'});
  $$('.rv,.ring3,.lt-v').forEach(e=>rvo.observe(e));
  const cu=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cu.unobserve(e.target);const el=e.target,n=+el.dataset.n;if(RM||!n)return;
    const t0=performance.now(),D=1500;el.textContent='0';(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/D));el.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString('en-US');if(p<1)requestAnimationFrame(f);})(t0);}),{threshold:.6});
  $$('[data-n]').forEach(e=>cu.observe(e));
  $$('.mnav a').forEach((a,i)=>a.style.setProperty('--i',i));
  /* form 106: one page, a line you drag between two readings */
  (function(){const b=$('#fmB');if(!b)return;const r=$('#fmR');$('#fmP').innerHTML=$('#fmA').innerHTML;let v=55,used=false,d=null;
    const set=x=>{v=Math.max(4,Math.min(96,x));b.style.setProperty('--v',v+'%');r.value=v;b.classList.toggle('lo',v<24);b.classList.toggle('hi',v>76);};
    const at=e=>{const q=b.getBoundingClientRect();set((e.clientX-q.left)/q.width*100);};
    b.addEventListener('pointerdown',e=>{d={x:e.clientX,moved:e.pointerType==='mouse'};used=true;try{b.setPointerCapture(e.pointerId);}catch(_){}if(d.moved){b.classList.add('drag');at(e);}});
    b.addEventListener('pointermove',e=>{if(!d)return;if(!d.moved&&Math.abs(e.clientX-d.x)<6)return;d.moved=true;b.classList.add('drag');at(e);});
    b.addEventListener('pointerup',e=>{if(d&&!d.moved)at(e);d=null;b.classList.remove('drag');});
    b.addEventListener('pointercancel',()=>{d=null;b.classList.remove('drag');});
    r.addEventListener('input',()=>{used=true;set(+r.value);});
    set(RM?55:90);
    if(!RM)new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();const t0=performance.now(),K=[[0,90],[1100,26],[1900,55]];
      (function f(t){if(used)return;const s=t-t0;let i=0;while(i<K.length-2&&s>K[i+1][0])i++;const a=K[i],c=K[i+1],p=Math.min(1,Math.max(0,(s-a[0])/(c[0]-a[0]))),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;set(a[1]+(c[1]-a[1])*e);if(s<K[K.length-1][0])requestAnimationFrame(f);})(t0);},{threshold:.5}).observe(b);})();
  /* example files */
  (function(){const tr=$('#csT');if(!tr)return;const cs=$$('.cs-c',tr),ds=$('#csD'),pv=$('#csP'),nx=$('#csN');cs.forEach(()=>ds.appendChild(document.createElement('i')));let cur=-1,raf=0;
    const upd=()=>{raf=0;const m=tr.getBoundingClientRect(),c=m.left+m.width/2;let k=0,best=1e9;cs.forEach((x,i)=>{const q=x.getBoundingClientRect(),dd=Math.abs(q.left+q.width/2-c);if(dd<best){best=dd;k=i;}});if(k===cur)return;cur=k;
      cs.forEach((x,i)=>x.classList.toggle('cur',i===k));[...ds.children].forEach((x,i)=>x.classList.toggle('on',i===k));pv.disabled=k===0;nx.disabled=k===cs.length-1;};
    let want=0,st=0;const go=i=>{want=Math.max(0,Math.min(cs.length-1,i));tr.dataset.used=1;const x=cs[want],m=tr.getBoundingClientRect(),q=x.getBoundingClientRect();tr.scrollBy({left:q.left+q.width/2-(m.left+m.width/2),behavior:RM?'auto':'smooth'});};
    tr.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd);},{passive:true});pv.addEventListener('click',()=>go(want-1));nx.addEventListener('click',()=>go(want+1));tr.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{want=cur;},180);},{passive:true});
    cs.forEach((x,i)=>x.addEventListener('click',()=>{if(i!==cur)go(i);}));upd();addEventListener('resize',upd);})();
  /* a year in four stops */
  (function(){const c=$('#yrC');if(!c)return;const D=[
    {w:'אוספים',l:['המעסיקים מוסרים טופס 106 עד 31 במרץ','אישורים שנתיים מהבנק, מקופות הגמל ומהביטוח','סוגרים את הנהלת החשבונות של השנה שעברה']},
    {w:'מגישים',l:['מכינים את הדוח השנתי ועוברים עליו יחד','בקשות להחזר מס לשכירים','אתם מאשרים, ורק אז מגישים']},
    {w:'בודקים',l:['סיכום של חצי שנה בעמוד אחד','מעדכנים מקדמות אם ההכנסה השתנתה','תיאום מס למי שהחליף עבודה']},
    {w:'מתכננים',l:['הפקדות לפנסיה ולקרן השתלמות לפני 31 בדצמבר','הוצאות ותרומות שכדאי להקדים','פגישת סוף שנה: מה צפוי בשנה הבאה']}];
    const tabs=$$('.yr-tabs button',c),mo=$$('.yr-line li',c),ul=$('#yrUl'),w=$('#yrW'),now=$('#yrNow'),cq=Math.floor(new Date().getMonth()/3);let q=-1,tm=0;
    const set=k=>{if(k===q)return;q=k;c.style.setProperty('--q',k);tabs.forEach((t,i)=>t.setAttribute('aria-selected',i===k));mo.forEach((m,i)=>m.classList.toggle('on',Math.floor(i/3)===k));
      c.dataset.q='0'+(k+1);w.textContent=D[k].w;w.classList.remove('sw');void w.offsetWidth;w.classList.add('sw');now.classList.toggle('on',k===cq);ul.innerHTML=D[k].l.map((t,i)=>'<li style="--d:'+(i*.08)+'s">'+t+'</li>').join('');};
    const DUR=4200;let vis=false,idle=0;
    const stop=()=>{clearTimeout(tm);tm=0;c.classList.remove('auto');};
    const run=()=>{stop();if(RM||!vis)return;c.classList.remove('auto');void c.offsetWidth;c.classList.add('auto');tm=setTimeout(()=>{if(!document.documentElement.classList.contains('a-stop'))set((q+1)%4);run();},DUR);};
    const pick=k=>{stop();clearTimeout(idle);set(k);idle=setTimeout(run,9000);};
    tabs.forEach((t,i)=>t.addEventListener('click',()=>pick(i)));mo.forEach((m,i)=>m.addEventListener('click',()=>pick(Math.floor(i/3))));
    c.style.setProperty('--dur',DUR+'ms');set(cq);
    new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){if(!tm)run();}else{stop();clearTimeout(idle);}},{threshold:.35}).observe(c);})();
  /* photograph a letter and send it */
  (function(){const s=$('#letter');if(!s)return;const chips=$$('.lt-ch button',s),inp=$('#ltF'),v=$('#ltV'),img=$('#ltI'),snd=$('#ltS'),wa=$('#ltW'),nt=$('#ltN');let kind=chips[0].dataset.k,file=null;
    const msg=()=>'היי דניאל, קיבלתי '+kind+'.'+(file?' מצורף צילום.':' אפשר לשלוח לך צילום?');
    const upd=()=>{wa.href='https://wa.me/972584673711?text='+encodeURIComponent(msg());};
    chips.forEach(c=>c.addEventListener('click',()=>{chips.forEach(x=>x.setAttribute('aria-pressed',x===c));kind=c.dataset.k;upd();}));
    inp.addEventListener('change',()=>{file=inp.files&&inp.files[0]||null;if(!file)return;img.src=URL.createObjectURL(file);v.classList.add('pic','on');$('#ltLt').textContent='לצלם שוב';snd.hidden=false;wa.textContent='לשלוח בלי התמונה';
      nt.textContent='התמונה מוכנה. היא נשארת בטלפון עד שתלחצו על שליחה.';upd();snd.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"});});
    snd.addEventListener('click',async()=>{const d={files:[file],text:msg()};if(navigator.canShare&&navigator.canShare(d)){try{await navigator.share(d);}catch(_){}}
      else{window.open(wa.href,'_blank','noopener');nt.textContent='נפתח וואטסאפ עם ההודעה. צרפו שם את התמונה ושלחו.';}});
    upd();})();
  /* bottom bar: marks where you are */
  (function(){const d=$('#dock');if(!d)return;const ls=$$('a[href^="#"]',d),ts=ls.map(a=>$(a.getAttribute('href')));let raf=0;
    const upd=()=>{raf=0;const y=innerHeight*.45;let k=0;ts.forEach((t,i)=>{if(t&&t.getBoundingClientRect().top<=y)k=i;});ls.forEach((a,i)=>a.classList.toggle('on',i===k));};
    addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd);},{passive:true});upd();})();
})();
(function(){const s=$('#ledA');if(s){const set=()=>{const w=s.clientWidth,h=s.clientHeight;if(!w)return;s.setAttribute('viewBox','0 0 '+w+' '+h);const r=w/2-1.5,d='M1.5,'+h+' V'+(r+1.5)+' A'+r+','+r+' 0 0 1 '+(w-1.5)+','+(r+1.5)+' V'+h;$$('path',s).forEach(p=>p.setAttribute('d',d));};set();addEventListener('resize',set);addEventListener('load',set);}
  const rp=$('#replay');if(rp)rp.addEventListener('click',()=>{const pre=$('#pre');if(RM||!pre)return;scrollTo(0,0);pre.classList.remove('go','out');pre.style.display='';void pre.offsetWidth;pre.classList.add('go');setTimeout(()=>pre.classList.add('out'),2150);setTimeout(()=>{pre.style.display='none';},3050);});})();
