(function(){
  /* header hides on the way down */
  const h=$('.hdr');let ly=scrollY,raf=0;addEventListener('scroll',()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const y=scrollY;if(document.body.classList.contains('menu')||$('#a11yP').classList.contains('open')){h.classList.remove('hdn');ly=y;return;}
    if(y>ly+8&&y>520)h.classList.add('hdn');else if(y<ly-8||y<520)h.classList.remove('hdn');ly=y;});},{passive:true});
  /* form handle: stop asking once it was moved */
  const fb=$('#fmB');fb&&fb.addEventListener('pointerdown',()=>fb.classList.add('used'),{once:true});
  /* example files: a small nudge shows they slide */
  const tr=$('#csT');if(tr&&!RM){let touched=false;tr.addEventListener('pointerdown',()=>{touched=true;},{once:true});new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();setTimeout(()=>{if(touched||tr.dataset.used)return;tr.style.scrollSnapType='none';tr.scrollBy({left:-90,behavior:'smooth'});setTimeout(()=>{tr.scrollBy({left:90,behavior:'smooth'});setTimeout(()=>{tr.style.scrollSnapType='';},600);},650);},900);},{threshold:.6}).observe(tr);}
  /* year: swipe between quarters */
  const yc=$('#yrC');if(yc){let s=null;yc.addEventListener('touchstart',e=>{const t=e.touches[0];s={x:t.clientX,y:t.clientY};},{passive:true});
    yc.addEventListener('touchend',e=>{if(!s)return;const t=e.changedTouches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;s=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.5)return;const tabs=$$('.yr-tabs button',yc),k=tabs.findIndex(b=>b.getAttribute('aria-selected')==='true');tabs[(k+(dx>0?1:3))%4].click();},{passive:true});}
  /* open / closed, wherever it is shown */
  try{const p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Jerusalem',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date()),g=t=>p.find(x=>x.type===t).value,m=(+g('hour')%24)*60+ +g('minute'),open=['Sun','Mon','Tue','Wed','Thu'].includes(g('weekday'))&&m>=510&&m<1080;
    $$('.opn').forEach(o=>{o.classList.toggle('is',open);o.textContent=open?'פתוח עכשיו':'סגור עכשיו. אפשר להשאיר הודעה בוואטסאפ';});}catch(_){$$('.opn').forEach(o=>o.remove());}
})();
