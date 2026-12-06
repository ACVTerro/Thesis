
(function(){
  var screens=[].slice.call(document.querySelectorAll('.screen'));
  var navItems=[['home','Home','home'],['services','Services','grid'],['requests','Requests','list'],['alerts','Alerts','bell'],['profile','Profile','user']];
  var ids=screens.map(function(s){return s.id.slice(2)});

  // bottom nav
  [].forEach.call(document.querySelectorAll('[data-nav]'),function(n){
    var cur=n.getAttribute('data-nav');
    n.innerHTML=navItems.map(function(i){
      return '<a href="#'+i[0]+'"'+(i[0]===cur?' aria-current="page"':'')+'><svg class="i" aria-hidden="true"><use href="#i-'+i[2]+'"/></svg>'+i[1]+'</a>';
    }).join('');
  });

  // screen index (desktop)
  var groups={},order=[];
  screens.forEach(function(s){var g=s.getAttribute('data-group');if(!groups[g]){groups[g]=[];order.push(g)}groups[g].push(s)});
  document.getElementById('index-nav').innerHTML=order.map(function(g){
    return '<div class="grp" style="margin-bottom:14px"><h2>'+g+'</h2><ul>'+groups[g].map(function(s){return '<li><a href="#'+s.id.slice(2)+'" data-ix="'+s.id.slice(2)+'">'+s.getAttribute('data-title')+'</a></li>'}).join('')+'</ul></div>';
  }).join('');

  function show(){
    var h=location.hash.replace('#','');
    if(ids.indexOf(h)<0)h='welcome';
    screens.forEach(function(s){s.hidden=(s.id!=='s-'+h)});
    var sc=document.querySelector('#s-'+h+' .scroll');if(sc)sc.scrollTop=0;
    [].forEach.call(document.querySelectorAll('[data-ix]'),function(a){
      if(a.getAttribute('data-ix')===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange',function(){show();var t=document.getElementById('toast');if(t)t.classList.remove('show')});show();

  // toasts
  var toast=document.getElementById('toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2200)}
  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-toast]');
    if(t){if(t.tagName==='A'&&t.getAttribute('href')==='#report')e.preventDefault();say(t.getAttribute('data-toast'))}
  });

  // OTP: move to next box
  var boxes=[].slice.call(document.querySelectorAll('#otp input'));
  boxes.forEach(function(b,i){
    b.addEventListener('input',function(){b.value=b.value.replace(/\D/g,'').slice(0,1);if(b.value&&boxes[i+1])boxes[i+1].focus()});
    b.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!b.value&&boxes[i-1])boxes[i-1].focus()});
  });

  // text size preview
  var size=document.getElementById('size'),prev=document.getElementById('prev');
  size.addEventListener('input',function(){prev.style.fontSize=size.value+'px'});

  // help chat
  var chat=document.getElementById('chat'),form=document.getElementById('composer'),msg=document.getElementById('msg');
  function add(text,me){var d=document.createElement('div');d.className='bub'+(me?' me':'');d.textContent=text;chat.appendChild(d);chat.scrollTop=chat.scrollHeight}
  function send(text){add(text,true);setTimeout(function(){add('Thanks. A staff member will reply here during office hours, 8 AM to 5 PM.',false)},700)}
  form.addEventListener('submit',function(e){e.preventDefault();var v=msg.value.trim();if(v){send(v);msg.value=''}});
  [].forEach.call(document.querySelectorAll('[data-say]'),function(b){b.addEventListener('click',function(){send(b.getAttribute('data-say'))})});

  // barangay directory (list built from the 26 barangays, filtered by the search box)
  var barangays=['Alipit','Bagumbayan','Bubukal','Calios','Duhat','Gatid','Jasaan','Labuin','Malinao','Oogong','Pagsawitan','Palasan','Patimbao','Poblacion I','Poblacion II','Poblacion III','Poblacion IV','Poblacion V','San Jose','San Juan','San Pablo Norte','San Pablo Sur','Santisima Cruz','Santo Angel Central','Santo Angel Norte','Santo Angel Sur'];
  var bl=document.getElementById('brgy-list');
  bl.innerHTML=barangays.map(function(n){
    return '<a class="row" href="#barangay-detail" data-name="'+n.toLowerCase()+'"><span class="tile s40"><svg class="i s20" aria-hidden="true"><use href="#i-bldg"/></svg></span><div class="tx"><b>'+n+'</b><span>Captain: [Name]</span></div><svg class="i s20" aria-hidden="true"><use href="#i-chev"/></svg></a>';
  }).join('');
  document.getElementById('bq').addEventListener('input',function(e){
    var v=e.target.value.trim().toLowerCase();
    [].forEach.call(bl.children,function(r){r.hidden=v&&r.getAttribute('data-name').indexOf(v)<0});
  });

  // star rating
  var stars=[].slice.call(document.querySelectorAll('[data-stars] button'));
  stars.forEach(function(s,i){s.addEventListener('click',function(){stars.forEach(function(t,j){t.classList.toggle('on',j<=i)})})});

  // inquiry form (design only)
  var inq=document.getElementById('inquiry');if(inq)inq.addEventListener('submit',function(e){e.preventDefault();say('Inquiry form is not connected in this design preview.')});


  // v2: queue ticket
  function showEl(el,on){el.hidden=!on;el.style.display=on?'flex':'none'}
  var qp=document.getElementById('q-pick'),qt=document.getElementById('q-ticket');
  document.getElementById('q-get').addEventListener('click',function(){showEl(qp,false);showEl(qt,true);say('Queue number A-042 reserved.')});
  document.getElementById('q-cancel').addEventListener('click',function(){showEl(qt,false);showEl(qp,true);say('Queue number cancelled.')});

  // v2: track by reference (any text works in the design)
  document.getElementById('trk-go').addEventListener('click',function(){
    if(!document.getElementById('trk-in').value.trim()){say('Enter a reference number first.');return}
    showEl(document.getElementById('trk-res'),true)});

  // v2: property tax calculator (sample figures)
  document.getElementById('tax-go').addEventListener('click',function(){
    if(!document.getElementById('tax-in').value.trim()){say('Enter a Tax Declaration Number first.');return}
    showEl(document.getElementById('tax-res'),true)});

  // v2: waste collection by barangay (sample days; rotates for the preview)
  var gs=document.getElementById('gb-sel');
  gs.innerHTML=barangays.map(function(n){return '<option>'+n+'</option>'}).join('');
  var days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  function gb(){
    var k=gs.selectedIndex%3, on=[[0,3],[1,4],[2,5]][k];
    document.getElementById('gb-name').textContent=gs.value;
    document.getElementById('gb-wk').innerHTML=days.map(function(d,i){return '<span'+(on.indexOf(i)>-1?' class="on"':'')+'>'+d+'</span>'}).join('');
    document.getElementById('gb-txt').textContent='Sample: collection on '+days[on[0]]+' and '+days[on[1]]+'. Replace with the official schedule.';
  }
  gs.addEventListener('change',gb);gb();


  // onboarding tour: swipeable (scroll-snap), Next button, clickable dots, mouse drag for desktop review
  var tr=document.getElementById('ob-track'),dots=[].slice.call(document.querySelectorAll('#ob-dots i')),oi=0,obn=document.getElementById('ob-next'),nOb=dots.length;
  function obMark(){dots.forEach(function(d,k){d.classList.toggle('on',k===oi)});obn.textContent=oi===nOb-1?'Get started':'Next'}
  function calm(){return !!document.querySelector('.phone.rm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}
  function obTo(k,smooth){if(!tr||!tr.clientWidth)return;oi=Math.max(0,Math.min(nOb-1,k));tr.scrollTo({left:oi*tr.clientWidth,behavior:smooth&&!calm()?'smooth':'auto'});obMark()}
  if(tr){
    tr.addEventListener('scroll',function(){if(!tr.clientWidth)return;var k=Math.round(tr.scrollLeft/tr.clientWidth);if(k!==oi){oi=k;obMark()}});
    var dx0=null;
    tr.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')dx0=e.clientX});
    window.addEventListener('pointerup',function(e){if(dx0===null)return;var d=e.clientX-dx0;dx0=null;if(Math.abs(d)>40)obTo(oi+(d<0?1:-1),true)});
    dots.forEach(function(d,k){d.addEventListener('click',function(){obTo(k,true)})});
    window.addEventListener('hashchange',function(){if(location.hash==='#onboarding'){setTimeout(function(){oi=0;tr.scrollLeft=0;obMark()},0)}});
  }
  obn.addEventListener('click',function(){if(oi<nOb-1){obTo(oi+1,true)}else{oi=0;if(tr)tr.scrollLeft=0;obMark();location.hash='signin'}});

  // search field: Enter keeps the user on the screen
  document.getElementById('q').addEventListener('keydown',function(e){if(e.key==='Enter')e.preventDefault()});
})();
