(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* KPI numbers count up whenever the dashboard is shown */
  function count(el){
    var t=el.getAttribute('data-final')||el.textContent;el.setAttribute('data-final',t);
    var m=t.match(/[\d,]+(\.\d+)?/);if(!m||reduce)return;
    var end=parseFloat(m[0].replace(/,/g,'')),dec=(m[1]||'').length,t0=null,pre=t.slice(0,m.index),post=t.slice(m.index+m[0].length);
    function f(n){return n.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})}
    function step(ts){if(!t0)t0=ts;var k=Math.min((ts-t0)/900,1),e=1-Math.pow(1-k,3);el.textContent=pre+f(end*e)+post;if(k<1)requestAnimationFrame(step);else el.textContent=t}
    requestAnimationFrame(step);
  }
  function run(){if(location.hash==='#dashboard'||location.hash==='')[].forEach.call(document.querySelectorAll('#v-dashboard .kpi b'),count)}
  window.addEventListener('hashchange',run);setTimeout(run,0);
  /* queue number flips when the next number is called */
  var next=document.getElementById('next'),sv=document.getElementById('serving');
  if(next&&sv&&!reduce)next.addEventListener('click',function(){sv.classList.remove('flip');void sv.offsetWidth;sv.classList.add('flip')});
})();
