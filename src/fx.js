/* v4 motion pass */
(function(){
  const ho=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('hon');ho.unobserve(e.target);}}),{rootMargin:'0px 0px -14% 0px'});
  $$('main h2,.final h2').forEach(h=>ho.observe(h));
  const inc=$('#price');if(inc)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){inc.classList.add('stamped');o.disconnect();}},{threshold:.35}).observe(inc);
})();
