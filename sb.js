// Tiny Supabase REST client for the public boards (problems, community).
// The key below is the public "publishable" key: it is meant to be in the browser.
// Row-level security only allows reading and posting; nothing can be edited or deleted from here.
(function () {
  var URL = 'https://lidvwgbqbuwydffgbgsp.supabase.co/rest/v1/';
  var KEY = 'sb_publishable__IM2nGE75dwczxlGv5Rj-A_LIEi1oBf';
  function headers(extra) {
    var h = { apikey: KEY, 'Content-Type': 'application/json' };
    for (var k in extra || {}) h[k] = extra[k];
    return h;
  }
  window.sb = {
    get: function (path) {
      return fetch(URL + path, { headers: headers() }).then(function (r) {
        if (!r.ok) throw new Error('Load failed (' + r.status + ')');
        return r.json();
      });
    },
    post: function (table, row) {
      return fetch(URL + table, { method: 'POST', headers: headers({ Prefer: 'return=minimal' }), body: JSON.stringify(row) })
        .then(function (r) { if (!r.ok) return r.text().then(function (t) { throw new Error(t || ('Post failed (' + r.status + ')')); }); });
    },
    esc: function (t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; },
    when: function (iso) {
      var d = new Date(iso);
      return isNaN(d) ? '' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    }
  };
})();
