/* over-paid tax: monthly withholding against the yearly bill, 2026 brackets */
(function(){const c=$('#tcC');if(!c)return;
  const B=[[7010,.10],[10060,.14],[19000,.20],[25100,.31],[46690,.35],[60130,.47],[Infinity,.50]],PT=242,PTS=2.25;
  const tax=(x,k)=>{let t=0,p=0;for(const [cap,r] of B){const c2=cap*k;if(x<=p)break;t+=(Math.min(x,c2)-p)*r;p=c2;}return t;};
  const rM=$('#tcM'),rS=$('#tcS'),mo=$$('.tc-mo button',c),oM=$('#tcMv'),oS=$('#tcSv'),o1=$('#tcW'),o2=$('#tcA'),oR=$('#tcR'),b2=$('.tc-b.t2',c),msg=$('#tcMsg'),wa=$('#tcWa');
  const f=n=>Math.round(n).toLocaleString('en-US');let shown=0,raf=0;
  const tween=to=>{cancelAnimationFrame(raf);if(RM){oR.textContent=f(to);shown=to;return;}const from=shown,t0=performance.now();(function g(t){const p=Math.min(1,(t-t0)/350),e=1-Math.pow(1-p,3);shown=from+(to-from)*e;oR.textContent=f(shown);if(p<1)raf=requestAnimationFrame(g);})(t0);};
  const fill=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');
  const upd=()=>{const M=+rM.value,S=+rS.value,w=M*Math.max(0,tax(S,1)-PTS*PT),a=Math.max(0,tax(S*M,12)-PTS*PT*12),r=Math.max(0,Math.round((w-a)/10)*10);
    oM.textContent=M;oS.textContent='₪'+f(S);mo.forEach((b,i)=>b.classList.toggle('x',i<M));fill(rM);fill(rS);
    o1.textContent='₪'+f(w);o2.textContent='₪'+f(a);b2.style.setProperty('--w',(w>0?Math.max(2,a/w*100):0)+'%');tween(r);
    msg.textContent=M===12?'שנה מלאה אצל מעסיק אחד: מהסיבה הזאת בדרך כלל אין החזר. יש סיבות אחרות, כמו תרומות, לידה או שני מעסיקים.':r===0?'בשכר הזה לא נוכה מס, אז אין מה להחזיר.':'המעסיק ניכה מס כאילו תעבדו כל השנה. בפועל עבדתם '+M+' חודשים, אז חלק מהמס חוזר.';
    wa.href='https://wa.me/972584673711?text='+encodeURIComponent('היי דניאל, עבדתי '+M+' חודשים בשנה בשכר של '+f(S)+' ₪ ברוטו.'+(r>0?' במחשבון באתר יצא החזר משוער של '+f(r)+' ₪. אפשר לבדוק?':' אפשר לבדוק אם מגיע לי החזר מס?'));};
  rM.addEventListener('input',upd);rS.addEventListener('input',upd);mo.forEach((b,i)=>b.addEventListener('click',()=>{rM.value=i+1;upd();}));upd();})();
