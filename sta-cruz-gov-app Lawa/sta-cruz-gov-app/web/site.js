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

/* Service finder (design preview): live match, links to the resident app */
(function(){var q=document.getElementById('fq'),r=document.getElementById('fres'),c=document.getElementById('fchips');if(!q)return;
var L=[['Barangay clearance','Certificates','#request'],['Certificate of indigency','Certificates','#request'],['Birth certificate (PSA)','Civil registry','#request'],['Business permit renewal','Permits','#request'],['Real property tax','Payments','#pay'],['Report a concern','Report','#report'],['Senior Citizen ID','IDs','#request'],['Burial assistance','Assistance','#assistance'],['Emergency numbers','Emergency','#emergency'],['Track a request','Requests','#track']];
function draw(v){v=v.trim().toLowerCase();if(!v){r.hidden=true;r.innerHTML='';return}
var m=L.filter(function(x){return (x[0]+' '+x[1]).toLowerCase().indexOf(v)>-1});
r.innerHTML=m.length?m.map(function(x){return '<li role="option"><a href="../index.html'+x[2]+'"><b>'+x[0]+'</b><span>'+x[1]+'</span></a></li>'}).join(''):'<li class="none">No match yet. Try "clearance", "permit" or "tax", or <a href="#contact">contact us</a>.</li>';r.hidden=false}
q.addEventListener('input',function(){draw(q.value)});
q.addEventListener('keydown',function(e){if(e.key==='Escape'){q.value='';draw('')}if(e.key==='ArrowDown'){var a=r.querySelector('a');if(a){e.preventDefault();a.focus()}}});
r.addEventListener('keydown',function(e){var a=document.activeElement;if(e.key==='ArrowDown'&&a.closest('li').nextElementSibling){e.preventDefault();a.closest('li').nextElementSibling.querySelector('a').focus()}if(e.key==='ArrowUp'){e.preventDefault();var p=a.closest('li').previousElementSibling;(p?p.querySelector('a'):q).focus()}});
document.getElementById('finder').addEventListener('submit',function(){var a=r.querySelector('a');if(a)a.focus();else draw(q.value||'a')});
c.addEventListener('click',function(e){if(e.target.tagName==='BUTTON'){q.value=e.target.textContent;draw(q.value);q.focus()}});})();
