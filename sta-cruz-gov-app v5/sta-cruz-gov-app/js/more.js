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
