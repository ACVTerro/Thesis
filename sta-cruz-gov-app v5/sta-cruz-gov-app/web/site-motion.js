(function(){
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var mast=document.querySelector('header.mast');
  function sc(){if(mast)mast.classList.toggle('scrolled',window.scrollY>8)}
  window.addEventListener('scroll',sc,{passive:true});sc();
  if(!('IntersectionObserver' in window)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay=''},1100)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  $$('.page').forEach(function(pg){
    $$('.blk h2,.blk .lead,.pg>h1,.cards>*,table,.cols>*,.card,.hot',pg).forEach(function(el,i){
      if(el.closest('.hero'))return;el.classList.add('rv');el.style.transitionDelay=Math.min(i%6,5)*70+'ms';io.observe(el)});
  });
})();
