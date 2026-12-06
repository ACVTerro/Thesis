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
