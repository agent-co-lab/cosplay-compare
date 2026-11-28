// 共通JS: 鮮度ルール（72時間超過でグレーアウト）、新品/中古タブ、締切フィルタ、並べ替え、検索、C109カウントダウン
(function () {
  var FETCHED = new Date('2026-11-29T00:00:00+09:00').getTime();
  if (Date.now() - FETCHED > 72 * 3600 * 1000) {
    document.querySelectorAll('[data-fetched]').forEach(function (el) { el.classList.add('stale'); });
    var b = document.getElementById('stale-banner');
    if (b) b.style.display = 'block';
  }

  // C109カウントダウン
  var cd = document.getElementById('countdown');
  if (cd) {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var ev = new Date('2026-12-29T00:00:00+09:00');
    var days = Math.round((ev.getTime() - now.getTime()) / 86400000);
    cd.textContent = days > 0 ? '残り' + days + '日' : (days === 0 ? '本日開催' : '開催済み');
  }

  var state = { cond: 'all', onlyOk: false };
  var dl = document.getElementById('deadline-filter');

  function apply() {
    document.querySelectorAll('tr[data-cond]').forEach(function (el) {
      var show = true;
      if (state.cond !== 'all' && el.getAttribute('data-cond') !== state.cond) show = false;
      if (state.onlyOk && el.getAttribute('data-badge') !== 'ok') show = false;
      el.style.display = show ? '' : 'none';
    });
    document.querySelectorAll('[data-has-new]').forEach(function (el) {
      var show = true;
      if (state.cond === 'new' && el.getAttribute('data-has-new') !== '1') show = false;
      if (state.cond === 'used' && el.getAttribute('data-has-used') !== '1') show = false;
      if (state.onlyOk && el.getAttribute('data-has-ok') !== '1') show = false;
      if (state.q && (el.getAttribute('data-name') || '').toLowerCase().indexOf(state.q) < 0) show = false;
      el.style.display = show ? '' : 'none';
    });
  }

  document.querySelectorAll('[data-cond-tab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('[data-cond-tab]').forEach(function (t) { t.classList.remove('is-active'); });
      tab.classList.add('is-active');
      state.cond = tab.getAttribute('data-cond-tab');
      apply();
    });
  });
  if (dl) dl.addEventListener('change', function () { state.onlyOk = dl.checked; apply(); });

  // 並べ替え（総額の安い順 / 納期の早い順）
  var sortSel = document.getElementById('sort-select');
  if (sortSel) {
    var rank = { ok: 0, maybe: 1, unknown: 2, ng: 3 };
    sortSel.addEventListener('change', function () {
      var tbody = document.querySelector('.offer-table tbody');
      if (!tbody) return;
      var rows = Array.prototype.slice.call(tbody.querySelectorAll('tr'));
      rows.sort(function (a, b) {
        if (sortSel.value === 'lead') {
          var d = (rank[a.getAttribute('data-badge')] || 9) - (rank[b.getAttribute('data-badge')] || 9);
          if (d !== 0) return d;
        }
        var ta = parseInt(a.getAttribute('data-total'), 10);
        var tb = parseInt(b.getAttribute('data-total'), 10);
        if (isNaN(ta)) ta = Infinity;
        if (isNaN(tb)) tb = Infinity;
        return ta - tb;
      });
      rows.forEach(function (r) { tbody.appendChild(r); });
    });
  }

  // ヘッダー検索（?q=）で一覧を絞り込む
  var q = new URLSearchParams(location.search).get('q');
  if (q) {
    state.q = q.toLowerCase();
    var input = document.querySelector('.site-search input');
    if (input) input.value = q;
    apply();
  }
})();
