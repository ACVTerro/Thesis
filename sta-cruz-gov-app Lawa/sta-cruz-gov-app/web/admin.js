(function(){
  var views=[].slice.call(document.querySelectorAll('.view')),shell=document.getElementById('shell'),login=document.getElementById('v-login');
  var ids=views.map(function(v){return v.id.slice(2)});
  var toast=document.getElementById('toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2200)}
  function show(){
    var h=location.hash.replace('#','');
    if(h!=='login'&&ids.indexOf(h)<0)h='login';
    var isLogin=h==='login';
    login.hidden=!isLogin;shell.hidden=isLogin;
    views.forEach(function(v){v.hidden=(v.id!=='v-'+h)});
    if(!isLogin){
      var v=document.getElementById('v-'+h);document.getElementById('ttl').textContent=v.getAttribute('data-title');v.scrollTop=0;
      [].forEach.call(document.querySelectorAll('[data-nav]'),function(a){var on=a.getAttribute('data-nav')===(h==='review'?'inbox':h);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    }
    toast.classList.remove('show');
  }
  window.addEventListener('hashchange',show);show();
  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-toast]');if(t){if(t.tagName==='A')e.preventDefault();say(t.getAttribute('data-toast'))}
    var r=e.target.closest('tr[data-go]');if(r&&!e.target.closest('button,a'))location.hash=r.getAttribute('data-go');
  });
  // inbox filter
  [].forEach.call(document.querySelectorAll('#inbox-tabs input'),function(i){i.addEventListener('change',function(){
    [].forEach.call(document.querySelectorAll('#inbox-body tr'),function(r){r.hidden=i.value&&r.getAttribute('data-st')!==i.value})})});
  // inbox: header search filters the table; click a column to sort
  var tsearch=document.querySelector('.top .search input'),body=document.getElementById('inbox-body');
  tsearch.addEventListener('input',function(){
    var v=tsearch.value.trim().toLowerCase();
    if(v&&location.hash!=='#inbox')location.hash='inbox';
    [].forEach.call(body.rows,function(r){r.hidden=v&&r.textContent.toLowerCase().indexOf(v)<0});
  });
  var dir={};
  [].forEach.call(document.querySelectorAll('#v-inbox th'),function(th,c){
    th.style.cursor='pointer';th.setAttribute('tabindex','0');th.setAttribute('title','Sort');
    function sort(){dir[c]=!dir[c];var rows=[].slice.call(body.rows);
      rows.sort(function(a,b){var x=a.cells[c].textContent,y=b.cells[c].textContent;return dir[c]?x.localeCompare(y):y.localeCompare(x)});
      rows.forEach(function(r){body.appendChild(r)});say('Sorted by '+th.textContent+(dir[c]?' (A to Z)':' (Z to A)'))}
    th.addEventListener('click',sort);th.addEventListener('keydown',function(e){if(e.key==='Enter')sort()});
  });
  // queue
  var n=34,sv=document.getElementById('serving'),w=document.getElementById('wait');
  document.getElementById('next').addEventListener('click',function(){
    n++;sv.textContent='A-0'+n;var f=w.firstElementChild;if(f)w.removeChild(f);
    var last=w.lastElementChild,num=(last?parseInt(last.querySelector('b').textContent.slice(2),10):n)+1;
    var d=document.createElement('div');d.innerHTML='<span class="d"></span><div><b>A-0'+num+'</b><span>Inquiry</span></div>';w.appendChild(d);
    if(w.firstElementChild)w.firstElementChild.firstElementChild.className='d cur';
    say('Now serving A-0'+n+'. Resident notified.');
  });
  // announcement live preview
  var at=document.getElementById('a-t'),am=document.getElementById('a-m');
  at.addEventListener('input',function(){document.getElementById('p-t').textContent=at.value||'Title'});
  am.addEventListener('input',function(){document.getElementById('p-m').textContent=am.value||'Message'});
})();

/* v21: saved views + keyboard shortcuts (design preview) */
(function(){var vs=document.getElementById('views');if(!vs)return;var rows=function(){return [].slice.call(document.querySelectorAll('#inbox-body tr'))};
var ACT=['New','Needs documents'],OLD=['Needs documents'],saved=[];try{saved=JSON.parse(localStorage.getItem('sv')||'[]')}catch(e){}
function apply(k){rows().forEach(function(r){var s=r.getAttribute('data-st');r.hidden=k==='act'?ACT.indexOf(s)<0:k==='old'?OLD.indexOf(s)<0:k.indexOf('st:')===0?s!==k.slice(3):false});
[].forEach.call(vs.querySelectorAll('button[data-v]'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===k)})}
function add(l,k){var b=document.createElement('button');b.type='button';b.textContent=l;b.setAttribute('data-v',k);vs.insertBefore(b,document.getElementById('sv'))}
saved.forEach(function(x){add(x[0],x[1])});
vs.addEventListener('click',function(e){var b=e.target.closest('button[data-v]');if(b){var all=document.querySelector('#inbox-tabs input[value=""]');if(all)all.checked=true;apply(b.getAttribute('data-v'))}});
document.getElementById('sv').addEventListener('click',function(){var c=document.querySelector('#inbox-tabs input:checked'),v=c?c.value:'';if(!v){var t=document.getElementById('toast');if(t){t.textContent='Pick a status tab first, then save the view.';t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2400)}return}
saved.push([v,'st:'+v]);try{localStorage.setItem('sv',JSON.stringify(saved))}catch(e){}add(v,'st:'+v)});
var kb=document.getElementById('kb'),g=0;function open(o){kb.hidden=!o;if(o)kb.querySelector('div').setAttribute('tabindex','-1'),kb.querySelector('div').focus()}
document.getElementById('kbo').addEventListener('click',function(){open(true)});kb.addEventListener('click',function(e){if(e.target===kb)open(false)});
document.addEventListener('keydown',function(e){var t=e.target,typing=/INPUT|TEXTAREA|SELECT/.test(t.tagName);if(e.key==='Escape'){open(false);return}if(typing||e.metaKey||e.ctrlKey||e.altKey)return;
if(e.key==='?'){open(true)}else if(e.key==='/'){var s=document.querySelector('.top .search input');if(s){e.preventDefault();s.focus()}}
else if(e.key==='g'){g=Date.now()}else if(e.key==='i'&&Date.now()-g<1200){location.hash='inbox'}
else if(e.key==='j'||e.key==='k'){var v=rows().filter(function(r){return !r.hidden}),i=v.indexOf(document.querySelector('#inbox-body tr.cur'));v.forEach(function(r){r.classList.remove('cur')});i=e.key==='j'?Math.min(v.length-1,i+1):Math.max(0,i-1);if(v[i]){v[i].classList.add('cur');v[i].scrollIntoView({block:'nearest'})}}
else if(e.key==='Enter'){var c=document.querySelector('#inbox-body tr.cur');if(c)c.click()}});})();

/* v22: restore focus after the shortcuts dialog and keep Tab inside it */
(function(){var kb=document.getElementById('kb');if(!kb)return;var prev=null;
document.addEventListener('focusin',function(e){if(kb.hidden)prev=e.target});
new MutationObserver(function(){if(kb.hidden&&prev&&document.contains(prev))prev.focus()}).observe(kb,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('keydown',function(e){if(e.key==='Tab'&&!kb.hidden){e.preventDefault();kb.querySelector('div').focus()}})})();
