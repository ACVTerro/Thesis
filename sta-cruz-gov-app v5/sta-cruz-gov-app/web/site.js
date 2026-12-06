(function(){
  var pages=[].slice.call(document.querySelectorAll('.page')),ids=pages.map(function(p){return p.id.slice(2)});
  var toast=document.getElementById('toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2200)}
  function show(){var h=location.hash.replace('#','');if(ids.indexOf(h)<0)h='home';
    pages.forEach(function(p){p.hidden=p.id!=='p-'+h});
    [].forEach.call(document.querySelectorAll('[data-nav]'),function(a){if(a.getAttribute('data-nav')===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    document.title=pages.filter(function(p){return !p.hidden})[0].getAttribute('data-title')+' | Santa Cruz, Laguna (design prototype)';window.scrollTo(0,0)}
  window.addEventListener('hashchange',show);show();
  document.addEventListener('click',function(e){var t=e.target.closest('[data-toast]');if(t){e.preventDefault();say(t.getAttribute('data-toast'))}});
  var fs=16;function setfs(d){fs=Math.max(14,Math.min(22,fs+d));document.documentElement.style.setProperty('--fs',fs+'px')}
  document.getElementById('fs-p').onclick=function(){setfs(2)};document.getElementById('fs-m').onclick=function(){setfs(-2)};
})();
