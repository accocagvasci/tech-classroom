/* Offline helper: only active when the page is opened from disk (file://).
   Chrome cannot fetch() local files, so files listed here are read from packed <name>.js scripts instead. */
(function () {
  if (location.protocol !== 'file:') return;
  var FILES = ["real-hardware/camera.glb","real-hardware/cooler.glb","real-hardware/cpu.glb","real-hardware/external.glb","real-hardware/fan.glb","real-hardware/gpu.glb","real-hardware/hdd.glb","real-hardware/keyboard.glb","real-hardware/microphone.glb","real-hardware/monitor.glb","real-hardware/motherboard.glb","real-hardware/mouse.glb","real-hardware/peripheral-sources.json","real-hardware/printer.glb","real-hardware/projector.glb","real-hardware/psu.glb","real-hardware/ram.glb","real-hardware/server.dae","real-hardware/sources.json","real-hardware/speaker.glb","real-hardware/ssd_solid_state_drive.glb","real-hardware/storage.glb","real-hardware/system_unit_update.glb","real-hardware/touchscreen.glb"], MIME = {"glb":"model/gltf-binary","dae":"model/vnd.collada+xml","json":"application/json","mp3":"audio/mpeg","wav":"audio/wav"};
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
