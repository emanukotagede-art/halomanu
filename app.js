(function () {
  'use strict';
  var C = window.APP_CONFIG || {};
  var EXEC = String(C.EXEC || '');
  var OK_URL = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_\-]+\/exec$/.test(EXEC);
  var PAGES = { murid: 1, wali: 1, pengaduan: 1, admin: 1 };

  function link(page) { return EXEC + '?page=' + page; }

  // Rute: /murid, /wali, /pengaduan, /admin atau ?page=murid&t=TOKEN -> alihkan ke Apps Script.
  var q = new URLSearchParams(location.search);
  var seg = location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  var qp = String(q.get('page') || '').toLowerCase();
  var page = PAGES[seg] ? seg : (PAGES[qp] ? qp : '');
  if (page && OK_URL) {
    var t = String(q.get('t') || '').toUpperCase().replace(/[^A-Z0-9\-]/g, '').slice(0, 20);
    var dest = link(page) + ((t && (page === 'murid' || page === 'wali')) ? '&t=' + encodeURIComponent(t) : '');
    location.replace(dest);
    return;
  }

  // Beranda
  document.getElementById('nama').textContent = C.NAMA || 'MANU';
  if (C.KONTAK) document.getElementById('kontak').textContent = C.KONTAK;
  if (!OK_URL) {
    var w = document.getElementById('warn');
    w.hidden = false;
    w.textContent = 'Belum dikonfigurasi: isi EXEC di config.js dengan URL deployment Apps Script (https://script.google.com/macros/s/.../exec).';
  }
  [].forEach.call(document.querySelectorAll('[data-page]'), function (a) {
    a.href = OK_URL ? link(a.getAttribute('data-page')) : '#';
  });
})();
