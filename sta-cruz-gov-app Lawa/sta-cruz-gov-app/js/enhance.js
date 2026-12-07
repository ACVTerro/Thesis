/* v5: working filters, live search, validation, accessibility prefs, Filipino (draft) */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var toast=$('#toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2200)}
  function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}

  /* ---- services filter ---- */
  var sv=$$('#s-services .row'),popular=['Guides for life events','Civil Registry','Business and Permits','Taxes and Payments'],online=['Guides for life events','National services','Civil Registry','Business and Permits','Taxes and Payments','Social Welfare','Environment','Health Services'];
  function svFilter(v){sv.forEach(function(r){var t=$('b',r).textContent;r.hidden=v==='Popular'?popular.indexOf(t)<0:v==='Online'?online.indexOf(t)<0:false})}
  $$('input[name=svc]').forEach(function(i){i.addEventListener('change',function(){svFilter(i.parentNode.textContent.trim())})});

  /* ---- alerts filter ---- */
  var alRows=$$('#s-alerts .row'),alHeads=$$('#s-alerts .h4');
  function alFilter(v){
    alRows.forEach(function(r){var k=($('.tx span',r)||{textContent:''}).textContent.split(/\s/)[0].trim();
      r.hidden=!(v==='All'||(v==='Advisories'&&(k==='Advisory'||k==='Notice'))||(v==='News'&&k==='News')||(v==='Events'&&k==='Event'))});
    alHeads.forEach(function(hd){var n=hd.nextElementSibling,any=false;while(n&&!n.classList.contains('h4')){if(n.classList.contains('row')&&!n.hidden)any=true;n=n.nextElementSibling}hd.hidden=!any});
    var e=$('#al-empty');var none=alRows.every(function(r){return r.hidden});if(e)e.hidden=!none;
  }
  var IL={search:'<div class="art-il"><svg class="il" viewBox="0 0 200 160" role="img" aria-label="Illustration: a magnifying glass"><ellipse class="a" cx="100" cy="86" rx="72" ry="64"/><circle class="w" cx="92" cy="76" r="30"/><path class="sc" d="M114 98 140 124"/><path class="s" d="M80 76h24"/></svg></div>',tray:'<div class="art-il"><svg class="il" viewBox="0 0 200 160" role="img" aria-label="Illustration: an empty tray"><ellipse class="a" cx="100" cy="86" rx="72" ry="64"/><path class="w" d="M44 96l14-46h84l14 46v34H44z"/><path class="s" d="M44 96h34l6 12h32l6-12h34"/></svg></div>'};
  var ae=document.createElement('div');ae.id='al-empty';ae.className='empty';ae.hidden=true;ae.innerHTML=IL.tray+'<b>Nothing here yet</b><span class="sm">We will post updates in this category.</span>';$('#s-alerts .scroll').appendChild(ae);
  $$('input[name=al]').forEach(function(i){i.addEventListener('change',function(){alFilter(i.parentNode.textContent.trim())})});

  /* ---- live search over services and screens ---- */
  var idx=[];
  $$('#s-services .row').forEach(function(r){idx.push({t:$('b',r).textContent,s:$('.tx span',r).textContent,h:r.getAttribute('href'),i:'doc'})});
  $$('#s-national a.row').forEach(function(r){idx.push({t:$('b',r).childNodes[0].textContent,s:'National service',h:r.getAttribute('href'),i:'globe'})});
  $$('.screen').forEach(function(s){var g=s.getAttribute('data-group');if(g==='States')return;var id=s.id.slice(2);
    if(['welcome','signin','otp','verify','home','search','pay-success','report-done'].indexOf(id)>-1)return;
    if(idx.some(function(x){return x.t===s.getAttribute('data-title')}))return;
    idx.push({t:s.getAttribute('data-title'),s:g,h:'#'+id,i:'chev'})});
  var q=$('#q'),box=$('#s-search .scroll'),pop=$$('.h4',box).pop(),popRow=$('.chips',box);
  var res=document.createElement('div');res.style.cssText='display:flex;flex-direction:column;gap:10px';box.insertBefore(res,box.children[0]);
  $$('.row,.h4',box).forEach(function(n){if(n.parentNode===box&&n!==pop)n.remove()});
  var cnt=document.createElement('h4');cnt.className='h4';res.appendChild(cnt);var list=document.createElement('div');list.style.cssText='display:flex;flex-direction:column;gap:10px';res.appendChild(list);
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function doSearch(){
    var v=q.value.trim().toLowerCase(),m=v?idx.filter(function(x){return (x.t+' '+x.s).toLowerCase().indexOf(v)>-1}):[];
    cnt.textContent=!v?'Type to search services, forms and offices':m.length+(m.length===1?' result':' results');
    list.innerHTML=m.slice(0,10).map(function(x){return '<a class="row" href="'+x.h+'"'+(x.h.indexOf('http')===0?' target="_blank" rel="noopener"':'')+'><span class="tile s44"><svg class="i s22" aria-hidden="true"><use href="#i-'+x.i+'"/></svg></span><div class="tx"><b>'+esc(x.t)+'</b><span>'+esc(x.s)+'</span></div><svg class="i s20" aria-hidden="true"><use href="#i-chev"/></svg></a>'}).join('')
      +(v&&!m.length?'<div class="empty"><div class="art-il">'+'<svg class="il" viewBox="0 0 200 160" role="img" aria-label="Illustration: a magnifying glass"><ellipse class="a" cx="100" cy="86" rx="72" ry="64"/><circle class="w" cx="92" cy="76" r="30"/><path class="sc" d="M114 98 140 124"/><path class="s" d="M80 76h24"/></svg></div><b>No results for "'+esc(q.value)+'"</b><span class="sm">Try a shorter word, or ask the help desk.</span><a class="btn ghost sm2" href="#help" style="margin-top:6px">Ask the help desk</a></div>':'');
  }
  q.value='cert';q.addEventListener('input',doSearch);doSearch();
  $$('a.chip',popRow).forEach(function(c){c.addEventListener('click',function(e){e.preventDefault();q.value=c.textContent;doSearch();q.focus()})});

  /* ---- validation ---- */
  function setErr(inp,msg){
    var f=inp.closest('.field')||inp.parentNode,e=$('.err',f);
    if(msg){inp.setAttribute('aria-invalid','true');if(!e){e=document.createElement('p');e.className='err';e.setAttribute('role','alert');f.appendChild(e)}e.textContent=msg}
    else{inp.removeAttribute('aria-invalid');if(e)e.remove()}
    return !msg;
  }
  var mob=$('#mobile');
  function okMobile(){var d=mob.value.replace(/[\s-]/g,'');return /^(\+63|63|0)?9\d{9}$/.test(d)}
  mob.addEventListener('input',function(){if(mob.hasAttribute('aria-invalid')&&okMobile())setErr(mob,'')});
  $('#s-signin a.btn[href="#otp"]').addEventListener('click',function(e){if(!okMobile()){e.preventDefault();setErr(mob,'Enter a valid mobile number, like 0917 123 4567.');mob.focus()}});
  mob.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();$('#s-signin a.btn[href="#otp"]').click()}});
  var fn=$('#fname'),ad=$('#addr'),pu=$('#purpose');
  var rq=$('#s-request'),rqSteps=$$('.rq-step',rq),rqSub=$('#rq-sub');
  function rqShow(n){rqSteps.forEach(function(s){var on=+s.getAttribute('data-step')===n;s.hidden=!on;s.style.display=on?'flex':'none'});
    $$('.stepper div',rq).forEach(function(d,k){d.classList.toggle('on',k<n)});
    rqSub.textContent=n===1?'Step 1 of 4: Your details':'Step 2 of 4: Upload your ID';var nt=$('#rq-note');if(nt)nt.innerHTML=n===1?'<b>Step 1 of 4</b> · Your details · about 3 minutes left':'<b>Step 2 of 4</b> · Upload your ID · about 2 minutes left';var sc=$('.scroll',rq);if(sc)sc.scrollTop=0}
  rqShow(1);
  $('#rq-n1').addEventListener('click',function(){
    var ok=true;
    if(!setErr(fn,fn.value.trim().length<3?'Enter your full name.':''))ok=false;
    if(!setErr(ad,ad.value.trim().length<5?'Enter your complete address.':''))ok=false;
    if(!setErr(pu,pu.value?'':'Choose a purpose.'))ok=false;
    if(!ok){var b=$('[aria-invalid="true"]',rq);if(b)b.focus();say('Please fix the highlighted fields.')}else rqShow(2);
  });
  $('#rq-b2').addEventListener('click',function(){rqShow(1)});
  $('#rq-n2').addEventListener('click',function(){if(!$('#rq-ok').checked){say('Please confirm the information is true.');return}location.hash='pay'});
  $('.back',rq).addEventListener('click',function(e){if($('.rq-step[data-step="2"]',rq).style.display==='flex'){e.preventDefault();rqShow(1)}});
  window.addEventListener('hashchange',function(){if(location.hash==='#request')rqShow(1)});
  [fn,ad].forEach(function(i){i.addEventListener('input',function(){if(i.hasAttribute('aria-invalid'))setErr(i,'')})});
  pu.addEventListener('change',function(){setErr(pu,'')});

  /* ---- accessibility prefs (text size, dark, contrast, motion), remembered ---- */
  var ph=$('#phone');
  function setSize(v){$$('.scroll').forEach(function(s){s.style.zoom=v/16});var p=$('#prev');if(p)p.style.fontSize=v+'px';var r=$('#size');if(r)r.value=v}
  var sz=$('#size');sz.addEventListener('input',function(){setSize(+sz.value);store('sz',sz.value)});
  var saved=+store('sz');if(saved)setSize(saved);
  $$('[data-pref]').forEach(function(i){var k=i.getAttribute('data-pref');
    function ap(){ph.classList.toggle(k,i.checked);store('pref-'+k,i.checked?'1':'0')}
    if(store('pref-'+k)==='1')i.checked=true;ap();i.addEventListener('change',ap)});


  /* ---- eligibility checker (sample rules) ---- */
  $('#el-go').addEventListener('click',function(){
    var age=parseInt($('#el-age').value,10),pwd=$('#el-pwd').checked,solo=$('#el-solo').checked,low=$('#el-low').checked,out=[];
    if(isNaN(age)){say('Enter your age first.');$('#el-age').focus();return}
    if(age>=60)out.push(['Senior Citizen ID and discounts','Apply at MSWD','assistance']);
    if(age>=60&&low)out.push(['Social pension (sample)','Indigent seniors','assistance']);
    if(pwd)out.push(['PWD ID and benefits','Apply or renew','assistance']);
    if(solo)out.push(['Solo Parent ID','Benefits and leave','assistance']);
    if(low)out.push(['Medical and burial assistance','MSWD','assistance'],['Certificate of Indigency','For school and hospital aid','assistance']);
    if(age>=15&&age<=30)out.push(['Livelihood and skills training','Youth programs','livelihood']);
    $('#el-res').innerHTML=out.length?'<h4 class="h4">You may qualify for</h4>'+out.map(function(o){return '<a class="row" href="#'+o[2]+'"><span class="tile g s40"><svg class="i s20" aria-hidden="true"><use href="#i-check"/></svg></span><div class="tx"><b>'+o[0]+'</b><span>'+o[1]+'</span></div><svg class="i s20" aria-hidden="true"><use href="#i-chev"/></svg></a>'}).join(''):'<div class="empty"><b>No matches from these answers</b><span class="sm">Ask MSWD about other programs.</span><a class="btn ghost sm2" href="#help">Ask the help desk</a></div>';
  });


  /* ---- tabbed screens: [data-tab] radios switch [data-panel] blocks; links with data-open pick a tab ---- */
  $$('.screen').forEach(function(sc){
    var tabs=$$('input[data-tab]',sc);if(!tabs.length)return;
    function sel(k){$$('[data-panel]',sc).forEach(function(p){p.hidden=p.getAttribute('data-panel')!==k});
      tabs.forEach(function(t){t.checked=t.getAttribute('data-tab')===k})}
    tabs.forEach(function(t){t.addEventListener('change',function(){sel(t.getAttribute('data-tab'))})});
    sc.tabSel=sel;sc.firstTab=tabs[0].getAttribute('data-tab');sel(sc.firstTab);
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-open]');if(!a)return;
    var s=document.getElementById('s-'+(a.getAttribute('href')||'').slice(1));if(s&&s.tabSel){s.tabSel(a.getAttribute('data-open'));s.keepTab=true}
  });
  /* arriving without data-open resets a tabbed screen to its first tab */
  window.addEventListener('hashchange',function(){
    var s=document.getElementById('s-'+location.hash.slice(1));
    if(s&&s.tabSel){if(!s.keepTab)s.tabSel(s.firstTab);s.keepTab=false}
  });

  /* ---- report routing (eReport style: each category goes to the right office) ---- */
  var route={'Road damage':'Municipal Engineering Office','Streetlight':'Municipal Engineering Office','Garbage':'Environment and Natural Resources Office','Flooding':'MDRRMO','Water supply':'Municipal Hall utilities desk','Other':'Municipal Hall front desk','Crime':'PNP Santa Cruz. If someone is in danger, call 911 first.','Fire':'BFP Santa Cruz. If there is a fire now, call 911 first.','Abuse':'MSWD, with PNP for urgent cases.','Scam':'PNP Anti-Cybercrime (placeholder). Do not share OTP or PIN.','Red tape':'Anti-Red Tape Authority (ARTA) and the Mayor\'s office.'};
  var rt=$('#route');
  function setRoute(){var c=$('input[name=cat]:checked');if(c&&rt)rt.textContent='Goes to: '+(route[c.parentNode.textContent.trim()]||'Municipal Hall')}
  $$('input[name=cat]').forEach(function(i){i.addEventListener('change',setRoute)});setRoute();

  /* ---- PIN keypads (create PIN, lock screen) ---- */
  $$('.pinpad').forEach(function(pp){
    var dots=$$('.pin i',pp),err=$('.pin-err',pp),pv='',want=pp.getAttribute('data-pin');
    function draw(){dots.forEach(function(d,k){d.classList.toggle('on',k<pv.length)})}
    $$('.key',pp).forEach(function(k){k.addEventListener('click',function(){
      var v=k.getAttribute('data-k');err.hidden=true;if(v==='x')pv=pv.slice(0,-1);else if(pv.length<6)pv+=v;draw();
      if(pv.length===6){
        if(want&&pv===want){err.textContent='Incorrect PIN. 2 tries left.';err.hidden=false;pp.classList.add('shake');setTimeout(function(){pp.classList.remove('shake');pv='';draw()},400);return}
        var m=pp.getAttribute('data-msg');if(m)say(m);
        setTimeout(function(){pv='';draw();guest=false;location.hash=pp.getAttribute('data-next')},300)}})});
  });

  /* ---- guest mode: browse freely, verified-only screens show a gate (like eGovPH's unverified users) ---- */
  var guest=false,gated=['request','pay','wallet','family','assistance','business','tax','visit'];
  $$('[data-guest]').forEach(function(a){a.addEventListener('click',function(){guest=true;updGuest()})});
  var gb=document.createElement('a');gb.href='#signin';gb.className='advisory guest';gb.hidden=true;gb.innerHTML='<svg class="i s22" aria-hidden="true"><use href="#i-lock"/></svg><div><b>You are browsing as a guest</b><span>Sign in to request documents, pay and get a queue number</span></div><em class="gchip">Sign in</em>';
  var hs=$('#s-home .scroll'),ar=$('#s-home a.card[href="#request-detail"]');if(ar&&ar.nextSibling)hs.insertBefore(gb,ar.nextSibling);else hs.insertBefore(gb,hs.firstChild);
  function updGuest(){gb.hidden=!guest}
  window.addEventListener('hashchange',function(){
    var h=location.hash.slice(1);
    if(guest&&gated.indexOf(h)>-1){location.replace('#gate');return}
    if(h==='otp'||h==='signin'){guest=false;updGuest()}
  });

  /* ---- Filipino (DRAFT wording; have an official translator review) ---- */
  var fil={'Home':'Tahanan','Services':'Serbisyo','Requests':'Request','Alerts':'Abiso','Profile':'Profile','Quick services':'Mabilisang serbisyo','See all':'Lahat','Your active request':'Aktibong request mo','Explore Santa Cruz':'Tuklasin ang Santa Cruz','Latest from the Municipal Hall':'Pinakabago mula sa Munisipyo','Emergency':'Emergency','Certificates':'Mga Sertipiko','Pay fees':'Magbayad','Report':'Ireport','Permits':'Mga Permit','Search services, forms, offices':'Maghanap ng serbisyo, form, opisina','My requests':'Mga request ko','Alerts and news':'Mga abiso at balita','Sign in':'Mag-sign in','Send code':'Ipadala ang code','Continue':'Magpatuloy','Submit':'Isumite','Help desk':'Tulong','Sign out':'Mag-sign out','Active':'Aktibo','Completed':'Tapos na','All':'Lahat','Popular':'Sikat','Online':'Online','Queue number':'Numero sa pila','Skip the line':'Iwasan ang pila','Weather and floods':'Panahon at baha','Water level: Normal':'Antas ng tubig: Normal','You are browsing as a guest':'Nagba-browse ka bilang bisita','Sign in to request documents, pay and get a queue number':'Mag-sign in para humiling ng dokumento, magbayad at kumuha ng numero sa pila','Coming up':'Paparating','Know Santa Cruz':'Kilalanin ang Santa Cruz',"Advisory: Water interruption":"Abiso: Putol ang tubig","More about the town":"Higit pa tungkol sa bayan","Next fact":"Susunod na kaalaman","Everything the municipality offers, in one place":"Lahat ng serbisyo ng munisipyo sa isang lugar","Guides for life events":"Gabay sa mga mahahalagang pangyayari sa buhay","Civil Registry":"Talaan ng Sibil","Business and Permits":"Negosyo at Permit","Taxes and Payments":"Buwis at Bayarin","Health Services":"Serbisyong Pangkalusugan","Social Welfare":"Kapakanang Panlipunan","Environment":"Kapaligiran","Disaster and Safety":"Sakuna at Kaligtasan","Public Documents and Forms":"Mga Pampublikong Dokumento at Porma","More":"Iba pa","National services":"Mga serbisyong pambansa","Visit the Hall":"Bumisita sa Munisipyo","Book a time or get a queue number":"Magpa-iskedyul o kumuha ng numero sa pila","Jobs and livelihood":"Trabaho at kabuhayan","Events and calendar":"Mga kaganapan at kalendaryo","Have your say":"Sabihin ang iyong saloobin","Polls and public hearings":"Mga botohan at pampublikong pagdinig","Feedback and complaints":"Puna at reklamo","Track documents, permits, reports and payments":"Subaybayan ang mga dokumento, permit, ulat at bayad","Payments":"Mga bayad","Processing":"Pinoproseso","Ready for pickup":"Handa nang kunin","Submitted":"Naisumite","Download all receipts":"I-download ang lahat ng resibo","Streetlight report":"Ulat sa ilaw sa kalsada","Official updates from the Municipal Hall":"Opisyal na balita mula sa Munisipyo","Advisories":"Mga abiso","News":"Balita","Events":"Mga kaganapan","Today":"Ngayon","Earlier this week":"Mas maaga ngayong linggo","Nothing here yet":"Wala pa rito","We will post updates in this category.":"Magpo-post kami ng balita sa kategoryang ito.","Verified resident":"Beripikadong residente","My Santa Cruz ID":"Aking Santa Cruz ID","Family members":"Mga miyembro ng pamilya","Personal information":"Personal na impormasyon","Payment history":"Kasaysayan ng bayad","Notifications and privacy":"Mga abiso at privacy","Language and accessibility":"Wika at accessibility","Help and contact":"Tulong at kontak","Explore Santa Cruz":"Tuklasin ang Santa Cruz","Know your town and your government":"Kilalanin ang inyong bayan at pamahalaan","About Santa Cruz":"Tungkol sa Santa Cruz","Municipal officials":"Mga opisyal ng munisipyo","Barangay directory":"Talaan ng mga barangay","Public documents":"Mga pampublikong dokumento","Tourism and places":"Turismo at mga lugar","Heritage walking trail":"Lakad sa makasaysayang landmark","You are all set, Juan":"Handa ka na, Juan","What do you need today?":"Ano ang kailangan mo ngayon?","Pick one to begin. You can find everything else in Services.":"Pumili ng isa para magsimula. Nasa Serbisyo ang iba pa.","Get a document":"Kumuha ng dokumento","Pay a fee or tax":"Magbayad ng bayarin o buwis","Report a problem":"Mag-ulat ng problema","Just let me look around":"Titingin-tingin muna ako","Tap Call, or copy a number. In danger, call 911 first.":"Pindutin ang Tawag o kopyahin ang numero. Kung may panganib, tumawag muna sa 911.","National emergency hotline":"Pambansang hotline para sa emergency","Local response":"Lokal na tugon","Call":"Tawag","Share my location with responders":"Ibahagi ang aking lokasyon sa rumeresponde","What to tell the dispatcher":"Ano ang sasabihin sa dispatcher","You are offline":"Walang koneksyon","Saved on this phone":"Naka-save sa teleponong ito","Try again":"Subukan muli","Status shown may be out of date until you are back online.":"Maaaring luma ang status hangga't wala pang koneksyon.","Pay fees":"Magbayad","Review and pay securely":"Suriin at magbayad nang ligtas","Choose how to pay":"Piliin kung paano magbabayad","Processing fee":"Bayad sa pagproseso","Documentary stamp":"Documentary stamp","Total":"Kabuuan","Unpaid":"Hindi pa bayad","Over the counter":"Sa counter","Payment received":"Natanggap ang bayad","Under review":"Sinusuri","Next step":"Susunod na hakbang","Wait for the review":"Hintayin ang pagsusuri","Bring when you pick it up":"Dalhin sa pagkuha","One valid ID":"Isang balidong ID","Show this at the Municipal Hall":"Ipakita ito sa Munisipyo","Download receipt":"I-download ang resibo","Contact office":"Kontakin ang opisina","Rate this service":"I-rate ang serbisyong ito","Tell us how it went":"Sabihin kung paano ito nangyari","Simple mode":"Simpleng mode","Larger text and only the main tasks on Home":"Mas malaking teksto at pangunahing gawain lang sa Home","Chat":"Chat","FAQ":"FAQ","Contact":"Kontak","Skip":"Laktawan","Create account":"Gumawa ng account","How it works":"Paano ito gumagana","Continue as guest":"Magpatuloy bilang bisita"};
  var enOrig=[];
  function tnodes(){var out=[],w=document.createTreeWalker(document.querySelector('.phone .screen')?document.querySelector('.phone'):document.body,NodeFilter.SHOW_TEXT);
    while(w.nextNode()){var n=w.currentNode;if(n.parentNode&&/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;if(n.textContent.trim())out.push(n)}return out}
  var orig=new WeakMap();
  function setLang(l){
    tnodes().forEach(function(n){var t=n.textContent.trim();
      if(l==='fil'){if(fil[t]){if(!orig.has(n))orig.set(n,n.textContent);n.textContent=n.textContent.replace(t,fil[t])}}
      else if(orig.has(n)){n.textContent=orig.get(n);orig.delete(n)}});
    $$('.phone input[placeholder]').forEach(function(i){var o=i.getAttribute('data-ph')||i.getAttribute('placeholder');if(fil[o]){i.setAttribute('data-ph',o);i.setAttribute('placeholder',l==='fil'?fil[o]:o)}});
    document.documentElement.lang=l==='fil'?'fil':'en';
    // nav labels are built by app.js
    $$('.nav a').forEach(function(a){var s=a.lastChild;if(l==='fil'){if(!a.hasAttribute('data-en')){a.setAttribute('data-en',s.textContent)}s.textContent=fil[a.getAttribute('data-en')]||s.textContent}else if(a.hasAttribute('data-en'))s.textContent=a.getAttribute('data-en')});
    store('lang',l);
  }
  $$('input[data-lang]').forEach(function(i){i.addEventListener('change',function(){setLang(i.getAttribute('data-lang'));say(i.getAttribute('data-lang')==='fil'?'Wika: Filipino (draft na salin)':'Language: English')})});
  if(store('lang')==='fil'){var fi=$('input[data-lang=fil]');fi.checked=true;setLang('fil')}
})();

;(function(){var $$=function(q,r){return Array.prototype.slice.call((r||document).querySelectorAll(q))};
  var MAP={'Submitted':'b2','Processing':'','Under review':'','Ready for pickup':'g','Completed':'g done','Unpaid':'r','Needs action':'r','Failed':'r','Refunded':'b2'};
  function norm(){$$('.pill').forEach(function(p){var t=p.textContent.trim();if(!(t in MAP))return;p.className='pill st'+(MAP[t]?' '+MAP[t]:'')})}
  norm();document.addEventListener('click',function(){setTimeout(norm,50)});window.addEventListener('hashchange',norm)})();
