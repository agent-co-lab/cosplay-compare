
// ローカルMVP用メトリクス: localStorage にのみ記録し、外部送信はしません。
(function () {
  var KEY = 'coscompare_metrics_v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-5000))); } catch (e) {} }
  var ev = load();
  ev.push({ type: 'view', page: location.pathname, costume: '', source: '', ts: new Date().toISOString() });
  save(ev);
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-costume]') : null;
    if (!a) return;
    var arr = load();
    arr.push({ type: 'click', page: location.pathname, costume: a.getAttribute('data-costume') || '', source: a.getAttribute('data-source') || '', ts: new Date().toISOString() });
    save(arr);
  });
})();
