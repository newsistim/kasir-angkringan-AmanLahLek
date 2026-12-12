/* ==========================================================================
   AMANLAHLEK JS POLISH — Interaction & Motion Layer
   Menambah animasi, mikro-interaksi, dan feedback visual tanpa mengubah
   logika bisnis inti. Dimuat setelah assets/script.js.
   ========================================================================== */
(function () {
  'use strict';

  /* 1. Enhanced Toast (slide-in, jenis, progress bar) */
  var _toastEl = null, _toastTimer = null, _toastProgressTimer = null;

  function _getToast() {
    if (!_toastEl) {
      _toastEl = document.getElementById('toast-notice');
      if (!_toastEl) {
        _toastEl = document.createElement('div');
        _toastEl.id = 'toast-notice';
        _toastEl.className = 'toast-notice';
        document.body.appendChild(_toastEl);
      }
    }
    return _toastEl;
  }
  function _clearToastTimers() {
    if (_toastTimer) { clearTimeout(_toastTimer); _toastTimer = null; }
    if (_toastProgressTimer) { clearInterval(_toastProgressTimer); _toastProgressTimer = null; }
  }
  function _escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // tampilkanToast(existing) -> enhanced dengan jenis & animasi
  window.tampilkanToast = function (pesan, jenis, durasi) {
    var t = _getToast();
    _clearToastTimers();
    t.className = 'toast-notice';
    if (jenis === 'success') {
      t.classList.add('toast-success');
      t.innerHTML = '<span class="toast-icon">✓</span><span class="toast-msg">' + _escapeHtml(pesan) + '</span>';
    } else if (jenis === 'error') {
      t.classList.add('toast-error');
      t.innerHTML = '<span class="toast-icon">⚠</span><span class="toast-msg">' + _escapeHtml(pesan) + '</span>';
    } else if (jenis === 'warning') {
      t.classList.add('toast-warning');
      t.innerHTML = '<span class="toast-icon">!</span><span class="toast-msg">' + _escapeHtml(pesan) + '</span>';
    } else {
      t.innerHTML = '<span class="toast-msg">' + _escapeHtml(pesan) + '</span>';
    }
    t.classList.add('show');
    var bar = document.createElement('div');
    bar.className = 'toast-progress';
    t.appendChild(bar);
    var lebar = 0, intervalMs = 30, totalMs = durasi || 3200;
    var stepWidth = 100 / (totalMs / intervalMs);
    _toastProgressTimer = setInterval(function () {
      lebar += stepWidth;
      if (lebar >= 100) { lebar = 100; clearInterval(_toastProgressTimer); _toastProgressTimer = null; }
      bar.style.width = lebar + '%';
    }, intervalMs);
    _toastTimer = setTimeout(function () { t.classList.remove('show'); _clearToastTimers(); }, totalMs);
  };

  /* 2. Count-up animasi untuk nilai rupiah */
  window.amanAnimateValue = function (id, start, end, durasi) {
    var el = document.getElementById(id);
    if (!el) return;
    var startTime = null, diff = end - start;
    durasi = durasi || 500;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / durasi, 1);
      el.innerText = 'Rp ' + Math.floor(progress * diff + start).toLocaleString('id-ID');
      if (progress < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  };

  /* 3. Ripple effect pada tombol */
  function addRipple(button) {
    button.addEventListener('click', function (e) {
      if (button.classList.contains('disabled') || button.disabled) return;
      var rect = button.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      button.appendChild(ripple);
      setTimeout(function () {
        if (ripple && ripple.parentNode) ripple.remove();
      }, 450);
    });
  }
  function initRippleButtons() {
    var btns = document.querySelectorAll('button:not([data-ripple-init])');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.setAttribute('data-ripple-init', '1');
      addRipple(b);
    }
  }

  /* 4. Confetti canvas saat pesanan sukses */
  var _confCanvas = null, _confCtx = null, _confParticles = [], _confRunning = false;
  function _initConfetti() {
    if (_confCanvas) return;
    _confCanvas = document.createElement('canvas');
    _confCanvas.id = 'confetti-canvas';
    _confCanvas.style.position = 'fixed';
    _confCanvas.style.top = '0'; _confCanvas.style.left = '0';
    _confCanvas.style.width = '100vw'; _confCanvas.style.height = '100vh';
    _confCanvas.style.pointerEvents = 'none'; _confCanvas.style.zIndex = '9999';
    _confCanvas.style.display = 'none';
    document.body.appendChild(_confCanvas);
    _confCtx = _confCanvas.getContext('2d');
    window.addEventListener('resize', function () {
      if (_confCanvas) { _confCanvas.width = window.innerWidth; _confCanvas.height = window.innerHeight; }
    });
    _confCanvas.width = window.innerWidth; _confCanvas.height = window.innerHeight;
  }
  function _rand(min, max) { return Math.random() * (max - min) + min; }
  window.amanConfetti = function () {
    _initConfetti();
    _confCanvas.style.display = 'block';
    _confParticles = [];
    var warna = ['#fbe6b2', '#d49a35', '#c84b17', '#e65100', '#ffffff', '#2e7d32'];
    for (var i = 0; i < 120; i++) {
      _confParticles.push({
        x: _rand(0, _confCanvas.width), y: _rand(-60, -10),
        vx: _rand(-3, 3), vy: _rand(3, 9),
        size: _rand(5, 11),
        warna: warna[Math.floor(Math.random() * warna.length)],
        rotasi: _rand(0, 360), vr: _rand(-12, 12)
      });
    }
    if (!_confRunning) { _confRunning = true; _animateConfetti(); }
  };
  function _animateConfetti() {
    if (!_confCtx || !_confCanvas) return;
    _confCtx.clearRect(0, 0, _confCanvas.width, _confCanvas.height);
    var aktif = false;
    for (var i = 0; i < _confParticles.length; i++) {
      var p = _confParticles[i];
      p.x += p.vx; p.y += p.vy; p.rotasi += p.vr; p.vy += 0.18;
      if (p.y < _confCanvas.height + 20) aktif = true;
      _confCtx.save();
      _confCtx.translate(p.x, p.y);
      _confCtx.rotate(p.rotasi * Math.PI / 180);
      _confCtx.fillStyle = p.warna;
      _confCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      _confCtx.restore();
    }
    if (aktif) { window.requestAnimationFrame(_animateConfetti); }
    else { _confRunning = false; _confCanvas.style.display = 'none'; }
  };

  /* 5. Pulse animasi card & estimator bar */
  window.amanPulseCard = function (cardEl) {
    if (!cardEl) return;
    cardEl.classList.add('card-pulse');
    setTimeout(function () { cardEl.classList.remove('card-pulse'); }, 600);
  };
  window.amanPulseEstimator = function () {
    var bar = document.getElementById('estimator-bar');
    if (!bar) return;
    bar.classList.add('estimator-pulse');
    setTimeout(function () { bar.classList.remove('estimator-pulse'); }, 500);
  };

  /* 6. Init: ripple + re-init saat render ulang menu */
  function initPolish() {
    initRippleButtons();
    if (typeof window.terapkanFilter === 'function') {
      var _orig = window.terapkanFilter;
      window.terapkanFilter = function () {
        var r = _orig.apply(this, arguments);
        setTimeout(initRippleButtons, 60);
        return r;
      };
    }
    window.amanToast = window.tampilkanToast;
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPolish);
  } else {
    initPolish();
  }
})();
