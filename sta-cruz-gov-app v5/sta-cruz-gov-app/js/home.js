/* Home identity: next local event, time-of-day greeting, Know Santa Cruz facts.
   Review helpers: ?today=2026-12-08 and ?hour=7 change the date and time the Home screen uses. */
(function () {
  'use strict';
  var q; try { q = new URLSearchParams(location.search); } catch (e) { q = { get: function () { return null; } }; }
  function now() {
    var d = new Date(), t = q.get('today'), h = q.get('hour');
    if (t && /^\d{4}-\d{2}-\d{2}$/.test(t)) { var p = t.split('-'); d = new Date(+p[0], +p[1] - 1, +p[2], d.getHours()); }
    if (h !== null && /^\d{1,2}$/.test(h)) d.setHours(+h);
    return d;
  }
  function $(id) { return document.getElementById(id); }
  var T = now();

  // ---- time of day greeting and header tint
  var hr = T.getHours();
  var tod = hr < 5 ? 'night' : hr < 12 ? 'morning' : hr < 14 ? 'noon' : hr < 18 ? 'afternoon' : hr < 22 ? 'evening' : 'night';
  var G = { morning: 'Magandang umaga,', noon: 'Magandang tanghali,', afternoon: 'Magandang hapon,', evening: 'Magandang gabi,', night: 'Magandang gabi,' };
  var hd = $('home-hd'), greet = $('greet');
  if (hd) hd.setAttribute('data-tod', tod);
  if (greet) greet.textContent = G[tod];

  // ---- next local event (dates from public sources, to be confirmed with the LGU)
  var EV = [
    { n: 'Kesong Puti Festival', h: 'Kesong Puti Festival', m: 3, d: 4, e: 11, s: 'April 4 to 11' },
    { n: 'Feast of Our Lady of Maulawin', h: 'Maulawin feast', m: 5, d: 4, e: 4, s: 'June 4' },
    { n: 'Town founding anniversary', h: 'Founding day', m: 8, d: 6, e: 6, s: 'September 6' },
    { n: 'Feast of the Immaculate Conception', h: 'Immaculate Conception feast', m: 11, d: 8, e: 8, s: 'December 8' }
  ];
  var today = new Date(T.getFullYear(), T.getMonth(), T.getDate()), best = null;
  EV.forEach(function (ev) {
    for (var y = 0; y < 2; y++) {
      var st = new Date(T.getFullYear() + y, ev.m, ev.d), en = new Date(T.getFullYear() + y, ev.m, ev.e);
      if (en >= today) {
        var live = st <= today, days = live ? 0 : Math.round((st - today) / 864e5);
        if (!best || days < best.days) best = { ev: ev, st: st, en: en, live: live, days: days };
        break;
      }
    }
  });
  var fest = $('fest');
  if (best && fest) {
    var mo = best.st.toLocaleString('en', { month: 'short' }).toUpperCase();
    $('fest-m').textContent = mo; $('fest-d').textContent = best.st.getDate();
    $('fest-n').textContent = best.ev.n; $('fest-s').textContent = best.ev.s;
    var c;
    if (best.live) c = best.en.getTime() === today.getTime() ? 'Today' : 'Happening now';
    else if (best.days === 1) c = 'Tomorrow';
    else if (best.days < 60) c = 'in ' + best.days + ' days';
    else c = 'in ' + Math.round(best.days / 30) + ' months';
    $('fest-c').textContent = c;
    $('fest-k').textContent = best.live ? 'Happening now' : 'Coming up';
    fest.classList.toggle('live', best.live);
    if (hd) hd.classList.toggle('festive', best.live);
    if (best.live && greet) greet.textContent = 'Maligayang pagdiriwang!';
  }

  // ---- Know Santa Cruz (facts from public sources, to be verified with the LGU)
  var F = [
    'Santa Cruz became its own town on September 6, 1602, when it separated from Lumban.',
    'The town has 26 barangays, five of them in the Poblacion area.',
    'The Santa Cruz River flows into Laguna de Bay, the big lake on the town\u2019s edge.',
    'The Immaculate Conception Parish Church was completed on December 8, 1608. Its feast is still celebrated every December 8.',
    'Kesong puti, a soft white cheese made from carabao\u2019s milk, is the town\u2019s signature product and has its own festival every April.',
    'Santa Cruz hosted the Palarong Pambansa in May 2014.',
    'Santa Cruz is the seat of Laguna\u2019s provincial government and is nicknamed the Land of Star.'
  ];
  var start = Math.floor((today - new Date(T.getFullYear(), 0, 0)) / 864e5), k = start % F.length;
  var kt = $('know-t'), kn = $('know-n'), kb = $('know-next');
  function showFact(animate) {
    if (!kt) return;
    function put() { kt.textContent = F[k]; if (kn) kn.textContent = (k + 1) + ' of ' + F.length; kt.classList.remove('swap'); }
    if (animate) { kt.classList.add('swap'); setTimeout(put, 180); } else put();
  }
  showFact(false);
  if (kb) kb.addEventListener('click', function () { k = (k + 1) % F.length; showFact(true); });
})();
