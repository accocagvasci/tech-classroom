/* Offline helper: only active when the page is opened from disk (file://).
   Chrome cannot fetch() local files, so files listed here are read from packed <name>.js scripts instead. */
(function () {
  if (location.protocol !== 'file:') return;
  var FILES = ["vendor/blockly/media/click.mp3","vendor/blockly/media/delete.mp3","vendor/blockly/media/disconnect.mp3"], MIME = {"glb":"model/gltf-binary","dae":"model/vnd.collada+xml","json":"application/json","mp3":"audio/mpeg","wav":"audio/wav"};
  var base = location.href.replace(/[#?].*$/, '').replace(/[^/]*$/, '');
  var store = window.__OFFLINE_FILES = window.__OFFLINE_FILES || {}, loading = {};
  var realFetch = window.fetch.bind(window);
  function keyOf(url) {
    var u = new URL(url, location.href).href.replace(/[#?].*$/, '');
    if (u.indexOf(base) !== 0) return null;
    var k = decodeURIComponent(u.slice(base.length));
    return FILES.indexOf(k) >= 0 ? k : null;
  }
  function load(k) {
    return loading[k] || (loading[k] = new Promise(function (ok, fail) {
      var s = document.createElement('script');
      s.src = k.split('/').map(encodeURIComponent).join('/') + '.js';
      s.onload = ok; s.onerror = function () { fail(new Error('Offline file missing: ' + k)); };
      document.head.appendChild(s);
    }));
  }
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || String(input);
    var k = keyOf(url);
    if (!k) return realFetch(input, init);
    return load(k).then(function () {
      return realFetch('data:' + (MIME[k.split('.').pop()] || 'application/octet-stream') + ';base64,' + store[k]);
    });
  };
})();
