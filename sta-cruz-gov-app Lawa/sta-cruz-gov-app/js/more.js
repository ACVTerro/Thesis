/* Job board filters and saved jobs; heritage trail progress. */
(function () {
  'use strict';
  // ---- jobs: filter chips
  var jobs = [].slice.call(document.querySelectorAll('#s-livelihood .job'));
  var empty = document.getElementById('jf-empty');
  [].forEach.call(document.querySelectorAll('input[data-jf]'), function (r) {
    r.addEventListener('change', function () {
      var f = r.getAttribute('data-jf'), n = 0;
      jobs.forEach(function (j) { var show = f === 'all' || j.getAttribute('data-cat') === f; j.hidden = !show; if (show) n++; });
      if (empty) empty.hidden = n > 0;
    });
  });
  // ---- jobs: save toggle (runs before the global toast handler, so the toast text matches the new state)
  [].forEach.call(document.querySelectorAll('[data-save]'), function (b) {
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      b.querySelector('span').textContent = on ? 'Saved' : 'Save';
      b.setAttribute('data-toast', on ? 'Job saved' : 'Removed from saved jobs');
    });
  });
  // ---- heritage trail progress
  var stops = [].slice.call(document.querySelectorAll('[data-stop]'));
  var bars = [].slice.call(document.querySelectorAll('#trail-bars i')), nEl = document.getElementById('trail-n'), card = document.getElementById('trail-card');
  function update(fromClick) {
    var done = 0;
    stops.forEach(function (s, i) {
      var on = s.querySelector('[data-visit]').checked;
      s.classList.toggle('done', on);
      if (bars[i]) bars[i].classList.toggle('on', on);
      if (on) done++;
    });
    if (nEl) nEl.textContent = done + ' of ' + stops.length;
    var all = done === stops.length && stops.length > 0;
    if (card) card.classList.toggle('complete', all);
    return all;
  }
  stops.forEach(function (s) {
    var cb = s.querySelector('[data-visit]');
    cb.addEventListener('change', function () {
      var all = update(true);
      if (all) { var t = document.querySelector('.phone .toast'); }
    });
  });
  update(false);
})();

/* v21: editable quick services, refresh bars, unsaved-changes guard. */
(function () {
  'use strict';
  var $ = function (q, r) { return (r || document).querySelector(q); };
  var $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }
  function say(t) { var x = document.createElement('a'); x.setAttribute('data-toast', t); document.body.appendChild(x); x.click(); x.remove(); }

  // ---- quick services
  var SV = [
    ['cert', 'Certificates', '#service-detail', 'doc', ''], ['pay', 'Pay fees', '#pay', 'card', 'a'],
    ['rep', 'Report', '#report', 'alert', 'r'], ['perm', 'Permits', '#business', 'bldg', 'g'],
    ['track', 'My requests', '#requests', 'list', ''], ['visit', 'Visit the Hall', '#visit', 'cal', 'a'],
    ['tax', 'Property tax', '#tax', 'bank', ''], ['health', 'Health', '#health', 'heart', 'r'],
    ['social', 'Social welfare', '#social', 'users', 'a'], ['jobs', 'Jobs', '#livelihood', 'brief', 'g'],
    ['waste', 'Waste pick-up', '#garbage', 'leaf', 'g'], ['id', 'My ID', '#wallet', 'id', '']
  ];
  var quick = $('#quick'), panel = $('#q-panel'), chips = $('#q-chips'), edit = $('#q-edit');
  if (quick && panel && chips && edit) {
    var sel = ['cert', 'pay', 'rep', 'perm'];
    try { var sv = JSON.parse(store('qs') || 'null'); if (sv && sv.length === 4) sel = sv; } catch (e) {}
    var by = {}; SV.forEach(function (s) { by[s[0]] = s; });
    function ico(n) { return '<svg class="i s28" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
    function draw() {
      quick.innerHTML = sel.map(function (k) { var s = by[k]; return '<a href="' + s[2] + '"><span class="tile ' + s[4] + '">' + ico(s[3]) + '</span>' + s[1] + '</a>'; }).join('');
      chips.innerHTML = SV.map(function (s) {
        var on = sel.indexOf(s[0]) > -1;
        return '<button type="button" class="qchip' + (on ? ' on' : '') + '" data-k="' + s[0] + '" aria-pressed="' + on + '">' + s[1] + '</button>';
      }).join('');
      $('#q-count').textContent = sel.length + ' of 4';
    }
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.qchip'); if (!b) return;
      var k = b.getAttribute('data-k'), i = sel.indexOf(k);
      if (i > -1) { if (sel.length > 1) sel.splice(i, 1); else return say('Keep at least one shortcut.'); }
      else if (sel.length < 4) sel.push(k); else return say('You can pick 4. Remove one first.');
      store('qs', JSON.stringify(sel)); draw();
    });
    edit.addEventListener('click', function () {
      var open = panel.hidden; panel.hidden = !open; edit.setAttribute('aria-expanded', open); edit.textContent = open ? 'Done' : 'Edit';
    });
    $('#q-done').addEventListener('click', function () { panel.hidden = true; edit.setAttribute('aria-expanded', 'false'); edit.textContent = 'Edit'; say('Shortcuts saved.'); });
    draw();
  }

  // ---- refresh bars
  function stamp() { var d = new Date(), h = d.getHours() % 12 || 12, m = ('0' + d.getMinutes()).slice(-2); return h + ':' + m + ' ' + (d.getHours() < 12 ? 'AM' : 'PM'); }
  function refresh(bar) {
    if (bar.classList.contains('busy')) return;
    bar.classList.add('busy'); $('.upd-t', bar).textContent = 'Refreshing…';
    setTimeout(function () { bar.classList.remove('busy'); $('.upd-t', bar).textContent = 'Updated ' + stamp(); }, 900);
  }
  $$('.upd').forEach(function (bar) {
    $('.upd-b', bar).addEventListener('click', function () { refresh(bar); });
    var sc = bar.closest('.scroll'), y0 = null;
    if (!sc) return;
    sc.addEventListener('pointerdown', function (e) { if (sc.scrollTop <= 0 && e.pointerType !== 'mouse') y0 = e.clientY; else y0 = null; });
    sc.addEventListener('pointermove', function (e) { if (y0 !== null && e.clientY - y0 > 70) { y0 = null; refresh(bar); } });
    sc.addEventListener('pointerup', function () { y0 = null; });
  });

  // ---- unsaved changes guard
  var GUARD = { 'report': '#home', 'assistance': '#social', 'request': '#service-detail' };
  var dirty = {};
  Object.keys(GUARD).forEach(function (id) {
    var sc = $('#s-' + id); if (!sc) return;
    sc.addEventListener('input', function (e) { if (e.isTrusted !== false) dirty[id] = true; });
  });
  var dlg = document.createElement('div'); dlg.className = 'dlg'; dlg.hidden = true; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-labelledby', 'dlg-t');
  dlg.innerHTML = '<div class="box"><b id="dlg-t">Leave without finishing?</b><p>You have typed something. Save it as a draft and finish later, or discard it.</p><button type="button" class="btn" data-a="keep">Keep editing</button><button type="button" class="btn ghost" data-a="save">Save draft and leave</button><button type="button" class="btn ghost danger-t" data-a="drop">Discard</button></div>';
  var ph = $('#phone') || document.body; ph.appendChild(dlg);
  var pending = null;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.screen:not([hidden]) .back'); if (!b) return;
    var scr = b.closest('.screen'), id = scr.id.replace('s-', '');
    if (!GUARD[id] || !dirty[id]) return;
    if (id === 'request') { var st1 = $('.rq-step[data-step="1"]', scr); if (!st1 || st1.style.display !== 'flex') return; }
    e.preventDefault(); e.stopImmediatePropagation(); pending = { id: id, to: b.getAttribute('href') || GUARD[id] };
    dlg.hidden = false; var k = $('[data-a="keep"]', dlg); if (k) k.focus();
  }, true);
  dlg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !pending) return;
    var a = b.getAttribute('data-a'); dlg.hidden = true;
    if (a === 'keep') { pending = null; return; }
    dirty[pending.id] = false; if (a === 'save') say('Draft saved. Finish it later from My requests.');
    location.hash = pending.to; pending = null;
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dlg.hidden) { dlg.hidden = true; pending = null; } });
  window.addEventListener('hashchange', function () { dlg.hidden = true; });
})();

/* v22: a11y from review (WCAG 2.4.3 / 2.4.2): title + focus on route change, restore focus after dialog, Tab trap */
(function () {
  var base = 'Santa Cruz, Laguna';
  function onRoute() {
    var s = document.querySelector('.screen:not([hidden])'); if (!s) return;
    var t = s.getAttribute('data-title'); document.title = (t ? t + ' · ' : '') + base;
    var h = s.querySelector('h1,h2,.hd h2'); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }
  }
  window.addEventListener('hashchange', function () { setTimeout(onRoute, 60); });
  var last = null; document.addEventListener('focusin', function (e) { var d = document.querySelector('.dlg'); if (!d || d.hidden) last = e.target; });
  var d = document.querySelector('.dlg');
  if (d) {
    new MutationObserver(function () { if (d.hidden && last && document.contains(last)) { try { last.focus({ preventScroll: true }); } catch (e) {} } }).observe(d, { attributes: true, attributeFilter: ['hidden'] });
    d.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return; var f = [].slice.call(d.querySelectorAll('button')); if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
  }
})();
