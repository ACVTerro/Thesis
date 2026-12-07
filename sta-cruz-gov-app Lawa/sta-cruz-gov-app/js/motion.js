/* Motion layer: screen direction, stagger, sliding tabs, confetti, busy buttons, skeletons. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var phone=$('#phone');if(!phone)return;
  var reduce=function(){return phone.classList.contains('rm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)};
  var tabRoots=['home','services','requests','alerts','profile'];
  var stack=[],cur=null,backNext=false,seen={};

  /* ---- direction + stagger ---- */
  $$('.hd .back').forEach(function(b){b.addEventListener('click',function(){backNext=true})});
  function dirFor(h){
    var d='fwd';
    if(cur===null)d='tab';
    else if(backNext||(stack.length>1&&stack[stack.length-2]===h)){d='back';stack.pop()}
    else if(tabRoots.indexOf(h)>-1&&tabRoots.indexOf(cur)>-1)d='tab';
    if(d!=='back'&&stack[stack.length-1]!==h)stack.push(h);
    if(stack.length>30)stack.shift();
    backNext=false;cur=h;return d;
  }
  var animTimer;
  function onShow(){
    var h=location.hash.replace('#','');var s=$('#s-'+h);if(!s)return;
    var d=dirFor(h);s.setAttribute('data-anim',d);
    $$('.scroll:not([hidden])',s).forEach(function(sc){$$(':scope>*',sc).slice(0,10).forEach(function(c,i){c.style.setProperty('--i',i)})});
    clearTimeout(animTimer);animTimer=setTimeout(function(){s.removeAttribute('data-anim')},900);
    requestAnimationFrame(placePills);
    if(h==='pay-success'||h==='report-done')confetti(s);
    skeleton(h,s);
  }
  window.addEventListener('hashchange',onShow);
  setTimeout(onShow,0);

  /* ---- sliding segmented-control pill ---- */
  $$('.seg').forEach(function(sg){if($('input[type=radio]',sg)){sg.classList.add('pilled');var p=document.createElement('i');p.className='seg-pill';sg.insertBefore(p,sg.firstChild)}});
  function place(sg){
    var p=$('.seg-pill',sg),c=$('label:has(input:checked)',sg)||$$('label',sg).filter(function(l){return $('input:checked',l)})[0];
    if(!p||!c||!c.offsetWidth)return;p.style.width=c.offsetWidth+'px';p.style.transform='translateX('+c.offsetLeft+'px)';
  }
  function placePills(){$$('.seg.pilled').forEach(place)}
  document.addEventListener('change',function(e){var sg=e.target.closest&&e.target.closest('.seg.pilled');if(sg)place(sg)});
  document.addEventListener('click',function(e){if(e.target.closest('[data-open]'))setTimeout(placePills,30)});
  window.addEventListener('resize',placePills);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(placePills);

  /* ---- confetti on success ---- */
  function confetti(s){
    if(reduce())return;var old=$('.confetti',s);if(old)old.remove();
    var c=document.createElement('div');c.className='confetti';c.setAttribute('aria-hidden','true');
    var cols=['#F2B23A','#0B5C7A','#1F8A4C','#C8403A','#2F86A6'];
    for(var i=0;i<26;i++){var p=document.createElement('i');
      p.style.left=(8+Math.random()*84)+'%';p.style.background=cols[i%cols.length];
      p.style.setProperty('--x',(Math.random()*120-60)+'px');p.style.setProperty('--r',(Math.random()*720-360)+'deg');
      p.style.setProperty('--d',(1.3+Math.random()*.9)+'s');p.style.setProperty('--l',(Math.random()*.35)+'s');c.appendChild(p)}
    s.appendChild(c);setTimeout(function(){c.remove()},2600);
  }

  /* ---- buttons that "work" for a moment before moving on ---- */
  function busy(sel,label){
    var b=$(sel);if(!b)return;
    b.addEventListener('click',function(e){
      if(b.classList.contains('busy')||reduce())return;
      if(e.defaultPrevented)return;
      e.preventDefault();var href=b.getAttribute('href'),html=b.innerHTML;
      b.classList.add('busy');b.textContent=label;
      setTimeout(function(){b.classList.remove('busy');b.innerHTML=html;location.hash=href.slice(1)},950);
    });
  }
  busy('#s-pay a.btn[href="#pay-success"]','Processing payment...');
  busy('#s-report a.btn[href="#report-done"]','Sending...');

  /* ---- skeletons: first visit to list screens ---- */
  function skeleton(h,s){
    if(reduce()||seen[h]||['requests','alerts','services'].indexOf(h)<0)return;seen[h]=1;
    var sc=$('.scroll:not([hidden])',s);if(!sc)return;
    var k=document.createElement('div');k.className='skel-list';k.setAttribute('aria-hidden','true');
    k.innerHTML='<div class="skel-row"></div><div class="skel-row"></div><div class="skel-row"></div><div class="skel-row"></div>';
    sc.insertBefore(k,sc.firstChild);sc.classList.add('loading');
    setTimeout(function(){sc.classList.remove('loading');k.remove();$$(':scope>*',sc).slice(0,10).forEach(function(c,i){c.style.setProperty('--i',i)});
      s.setAttribute('data-anim','tab');setTimeout(function(){s.removeAttribute('data-anim')},900)},520);
  }
})();
