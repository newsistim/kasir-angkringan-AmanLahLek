
/* === LEGACY ANDROID 4.4-6 & iOS 9-11 POLYFILLS === */
(function(){
  if (typeof NodeList !== 'undefined' && NodeList.prototype && !NodeList.prototype.forEach) {
    NodeList.prototype.forEach = Array.prototype.forEach;
  }
  if (typeof Element !== 'undefined' && Element.prototype) {
    if (!Element.prototype.matches) {
      Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector || function(s) {
        var matches = (this.document || this.ownerDocument).querySelectorAll(s), i = matches.length;
        while (--i >= 0 && matches.item(i) !== this) {}
        return i > -1;
      };
    }
    if (!Element.prototype.closest) {
      Element.prototype.closest = function(s) {
        var el = this;
        do {
          if (el && el.matches && el.matches(s)) return el;
          el = el.parentElement || el.parentNode;
        } while (el !== null && el.nodeType === 1);
        return null;
      };
    }
  }
  if (typeof window.Promise === 'undefined') {
    window.Promise = function(executor) {
      var self = this;
      self._state = 0;
      self._val = undefined;
      self._cbs = [];
      function done(state, val) {
        if (self._state !== 0) return;
        self._state = state;
        self._val = val;
        setTimeout(function() {
          for (var i = 0; i < self._cbs.length; i++) handle(self._cbs[i]);
          self._cbs = [];
        }, 0);
      }
      function handle(cb) {
        if (self._state === 0) { self._cbs.push(cb); return; }
        var fn = self._state === 1 ? cb.ok : cb.err;
        if (!fn) { (self._state === 1 ? cb.res : cb.rej)(self._val); return; }
        try { cb.res(fn(self._val)); } catch (e) { cb.rej(e); }
      }
      self.then = function(ok, err) {
        return new window.Promise(function(res, rej) {
          handle({ ok: ok, err: err, res: res, rej: rej });
        });
      };
      self['catch'] = function(err) { return self.then(null, err); };
      try { executor(function(v){ done(1, v); }, function(e){ done(2, e); }); } catch (e) { done(2, e); }
    };
    window.Promise.resolve = function(v) { return new window.Promise(function(res){ res(v); }); };
    window.Promise.reject = function(e) { return new window.Promise(function(_, rej){ rej(e); }); };
  }
})();


if (!Array.prototype.includes) { Array.prototype.includes = function(el) { return this.indexOf(el) !== -1; }; }
if (!String.prototype.includes) { String.prototype.includes = function(s, start) { if (typeof start !== "number") start = 0; return this.indexOf(s, start) !== -1; }; }
if (!String.prototype.startsWith) { String.prototype.startsWith = function(s, pos) { return this.substr(!pos || pos < 0 ? 0 : +pos, s.length) === s; }; }
if (!Array.prototype.find) { Array.prototype.find = function(p) { for (var i = 0; i < this.length; i++) { if (p.call(arguments[1], this[i], i, this)) return this[i]; } return undefined; }; }
if (!Array.prototype.findIndex) { Array.prototype.findIndex = function(p) { for (var i = 0; i < this.length; i++) { if (p.call(arguments[1], this[i], i, this)) return i; } return -1; }; }
if (typeof Object.assign !== "function") { Object.assign = function(target) { if (target == null) throw new TypeError("Cannot convert undefined or null to object"); var to = Object(target); for (var i = 1; i < arguments.length; i++) { var next = arguments[i]; if (next != null) { for (var k in next) { if (Object.prototype.hasOwnProperty.call(next, k)) to[k] = next[k]; } } } return to; }; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
// Fallback fetch() untuk iPad / iOS versi lama (iOS 9 - 10.2)
if (typeof window.fetch !== "function") {
  window.fetch = function (url, opts) {
    opts = opts || {};
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open(opts.method || "GET", url, true);
      if (opts.headers) {
        Object.keys(opts.headers).forEach(function (k) {
          xhr.setRequestHeader(k, opts.headers[k]);
        });
      }
      xhr.onload = function () {
        var bodyText = xhr.responseText;
        resolve({
          ok: xhr.status >= 200 && xhr.status < 300,
          status: xhr.status,
          text: function text() {
            return Promise.resolve(bodyText);
          },
          json: function json() {
            return Promise.resolve(JSON.parse(bodyText));
          },
          blob: function blob() {
            return Promise.resolve(new Blob([xhr.response]));
          }
        });
      };
      xhr.onerror = function () {
        reject(new Error("Network error"));
      };
      xhr.send(opts.body || null);
    });
  };
}
var API_URL = "https://script.google.com/macros/s/AKfycbz1NjdAcdePA0Zo8_A3D3nWdrCLBvZETZa5V7ebbq2uvmBQLqbtpBCXpIfs--yqijl6hw/exec";
var STORAGE_STOK_KEY = "stokHabisAmanLahLek";
var STORAGE_BESTSELLER_KEY = "bestSellerAmanLahLek";
var STORAGE_MEMBER_KEY = "memberAngkringanAmanLahLek";
var STORAGE_RIWAYAT_KEY = "riwayatPesananAmanLahLek";
var STORAGE_BOARDGAME_KEY = "boardGamesAmanLahLek";
var BOARDGAME_CADANGAN = [{
  id: "BG-1",
  nama: "Uno",
  pemain: "2-10 Orang",
  status: "Tersedia",
  meja: ""
}, {
  id: "BG-2",
  nama: "Catur",
  pemain: "2 Orang",
  status: "Tersedia",
  meja: ""
}, {
  id: "BG-3",
  nama: "Ludo",
  pemain: "2-4 Orang",
  status: "Tersedia",
  meja: ""
}, {
  id: "BG-4",
  nama: "Monopoli",
  pemain: "2-6 Orang",
  status: "Tersedia",
  meja: ""
}, {
  id: "BG-5",
  nama: "Jenga / Balok Susun",
  pemain: "2+ Orang",
  status: "Tersedia",
  meja: ""
}];
var daftarBoardGame = [];
function bgEscapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function muatBoardGameLokal() {
  try {
    var r = localStorage.getItem(STORAGE_BOARDGAME_KEY);
    if (r) {
      var parsed = JSON.parse(r);
      if (Array.isArray(parsed)) {
        daftarBoardGame = parsed;
        return;
      }
    }
  } catch (e) {}
  if (daftarBoardGame.length === 0) daftarBoardGame = [].concat(BOARDGAME_CADANGAN);
}
function simpanBoardGameLokal() {
  try {
    localStorage.setItem(STORAGE_BOARDGAME_KEY, JSON.stringify(daftarBoardGame));
  } catch (e) {}
}
function getBoardGameIconSvg(nama) {
  var n = String(nama || "").toLowerCase();
  if (/uno|kartu|remi|poker|gaple/.test(n)) {
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="16" rx="2"/><path d="M4 7v11a2 2 0 0 0 2 2h9"/><circle cx="12" cy="11" r="2.2"/></svg>';
  }
  if (/dam|catur|chess|ludo|monopoli|batu|halma/.test(n)) {
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>';
  }
  return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1" fill="currentColor"/></svg>';
}
function formatPemainBoardGame(val) {
  var s = String(val || "").trim();
  if (!s) return "";
  if (/^\d+(\s*[-–]\s*\d+)?$/.test(s)) return s + " Pemain";
  return s;
}
function renderBoardGameSection() {
  var sec = document.getElementById("boardgame-section");
  var grid = document.getElementById("boardgame-grid");
  var pill = document.getElementById("boardgame-summary-pill");
  if (!sec || !grid) return;
  if (!Array.isArray(daftarBoardGame) || daftarBoardGame.length === 0) {
    sec.style.display = "none";
    return;
  }
  sec.style.display = "block";
  var jTersedia = 0;
  var jDipakai = 0;
  for (var i = 0; i < daftarBoardGame.length; i++) {
    if (String(daftarBoardGame[i].status || "").toLowerCase().indexOf("pakai") !== -1) jDipakai++;
    else jTersedia++;
  }
  if (pill) {
    pill.innerText = jDipakai > 0 ? jTersedia + " Ready • " + jDipakai + " Dipakai" : jTersedia + " Tersedia";
  }
  var usersSvg = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
  grid.innerHTML = "";
  daftarBoardGame.forEach(function (bg) {
    var sedangDipakai = String(bg.status || "").toLowerCase().indexOf("pakai") !== -1;
    var card = document.createElement("div");
    card.className = "bg-card atelier-bg-card" + (sedangDipakai ? " in-use" : "");
    var pemainTxt = formatPemainBoardGame(bg.pemain);
    var pemainHtml = pemainTxt ? '<span class="bg-card-players">' + usersSvg + '<span>' + bgEscapeHtml(pemainTxt) + '</span></span>' : "";
    var mejaHtml = sedangDipakai && bg.meja ? '<span class="bg-meja-tag">' + bgEscapeHtml(bg.meja) + '</span>' : "";
    var badgeHtml = sedangDipakai
      ? '<span class="bg-status-badge dipakai"><span class="bg-dot"></span>Dipakai</span>'
      : '<span class="bg-status-badge tersedia"><span class="bg-dot"></span>Tersedia</span>';
    card.innerHTML =
      '<div class="bg-card-top">' +
        '<span class="bg-card-emblem">' + getBoardGameIconSvg(bg.nama) + '</span>' +
        '<div class="bg-card-info">' +
          '<div class="bg-card-title">' + bgEscapeHtml(bg.nama) + '</div>' +
          pemainHtml +
        '</div>' +
      '</div>' +
      '<div class="bg-status-row">' + badgeHtml + mejaHtml + '<span class="bg-free-tag">Gratis</span></div>';
    card.addEventListener("click", function () {
      if (sedangDipakai) {
        tampilkanToast(bg.nama + " sedang dipakai" + (bg.meja ? " (" + bg.meja + ")" : "") + ". Coba board game lain yang tersedia!");
      } else {
        tampilkanToast(bg.nama + " tersedia! Pinjam gratis di kasir atau tanya lewat Live Chat.");
      }
    });
    grid.appendChild(card);
  });
}

var MENU_CADANGAN = [{
  id: "c1",
  nama: "Butterscotch",
  kategori: "Coffee",
  harga: 15000,
  status: "Tersedia"
}, {
  id: "c2",
  nama: "Vanilla Latte",
  kategori: "Coffee",
  harga: 15000,
  status: "Tersedia"
}, {
  id: "c3",
  nama: "Caramel Latte",
  kategori: "Coffee",
  harga: 15000,
  status: "Tersedia"
}, {
  id: "c4",
  nama: "Hazelnut Latte",
  kategori: "Coffee",
  harga: 15000,
  status: "Tersedia"
}, {
  id: "c5",
  nama: "Espresso",
  kategori: "Coffee",
  harga: 10000,
  status: "Tersedia"
}, {
  id: "c6",
  nama: "Americano",
  kategori: "Coffee",
  harga: 15000,
  status: "Tersedia"
}, {
  id: "c7",
  nama: "Sanger",
  kategori: "Coffee",
  harga: 15000,
  status: "Tersedia"
}, {
  id: "c8",
  nama: "Kopi Susu Gula Aren",
  kategori: "Coffee",
  harga: 18000,
  status: "Tersedia",
  bestSeller: true
}, {
  id: "c9",
  nama: "Long Black",
  kategori: "Coffee",
  harga: 15000,
  status: "Tersedia"
}, {
  id: "c10",
  nama: "Caramel Machiato",
  kategori: "Coffee",
  harga: 23000,
  status: "Tersedia"
}, {
  id: "c11",
  nama: "Triple Peach Americano",
  kategori: "Coffee",
  harga: 23000,
  status: "Tersedia"
}, {
  id: "s1",
  nama: "Matcha",
  kategori: "Soft Drink",
  harga: 20000,
  status: "Tersedia",
  bestSeller: true
}, {
  id: "s2",
  nama: "Taro",
  kategori: "Soft Drink",
  harga: 20000,
  status: "Tersedia"
}, {
  id: "s3",
  nama: "Red Velvet",
  kategori: "Soft Drink",
  harga: 20000,
  status: "Tersedia"
}, {
  id: "s4",
  nama: "Coklat",
  kategori: "Soft Drink",
  harga: 20000,
  status: "Tersedia"
}, {
  id: "s5",
  nama: "Strawberry",
  kategori: "Soft Drink",
  harga: 20000,
  status: "Tersedia"
}, {
  id: "t1",
  nama: "Lyche Tea",
  kategori: "Tea",
  harga: 20000,
  status: "Tersedia"
}, {
  id: "t2",
  nama: "Lemon Tea",
  kategori: "Tea",
  harga: 20000,
  status: "Tersedia"
}, {
  id: "t3",
  nama: "Peach Tea",
  kategori: "Tea",
  harga: 20000,
  status: "Tersedia"
}, {
  id: "t4",
  nama: "Thai Tea",
  kategori: "Tea",
  harga: 20000,
  status: "Tersedia"
}, {
  id: "m1",
  nama: "Indomie Kuah",
  kategori: "Makanan Ringan",
  harga: 12000,
  status: "Tersedia"
}, {
  id: "m2",
  nama: "Indomie Goreng",
  kategori: "Makanan Ringan",
  harga: 6000,
  status: "Tersedia"
}, {
  id: "m3",
  nama: "Sosis",
  kategori: "Makanan Ringan",
  harga: 6000,
  status: "Tersedia"
}, {
  id: "m4",
  nama: "Nugget",
  kategori: "Makanan Ringan",
  harga: 6000,
  status: "Tersedia"
}];
var VOUCHER_CADANGAN = [{
  kode: "NGOPI5RB",
  judul: "Potongan Rp 5.000 Semua Menu",
  jenis: "NOMINAL",
  nilai: 5000,
  minBelanja: 20000,
  kuota: 100,
  status: "Aktif"
}, {
  kode: "HEMAT10",
  judul: "Diskon 10% Khusus Member",
  jenis: "PERSEN",
  nilai: 10,
  minBelanja: 15000,
  kuota: 100,
  status: "Aktif"
}];
var TAMBAHAN_CADANGAN = [{
  nama: "ICE",
  harga: 0
}];
var daftarMenu = [],
  daftarTambahan = [].concat(TAMBAHAN_CADANGAN),
  daftarVoucher = [].concat(VOUCHER_CADANGAN);
var kategoriAktif = "Semua",
  catatanPesanan = [],
  stokHabisMap = {},
  bestSellerMap = {},
  memberAktif = null,
  modeAuth = "login",
  toastTimer = null;
var metodeBayarPelanggan = "QRIS";
var buktiTransferBase64 = "";
function tampilkanToast(pesan) {
  var t = document.getElementById("toast-notice");
  t.innerText = pesan;
  t.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    return t.classList.remove("show");
  }, 3200);
}
function isMinuman(kategori) {
  return !String(kategori || "").toLowerCase().includes("makanan");
}
function isMenuMineral(itemOrNama) {
  var nama = typeof itemOrNama === "object" && itemOrNama !== null ? itemOrNama.nama || "" : itemOrNama || "";
  return /mineral/i.test(String(nama));
}
function getHargaIce(itemOrNama) {
  return isMenuMineral(itemOrNama) ? 2000 : 0;
}
var HARGA_ADDON_TELUR = 3000;
function isMenuIndomie(itemOrNama) {
  var nama = typeof itemOrNama === "object" && itemOrNama !== null ? itemOrNama.nama || "" : itemOrNama || "";
  return /indomie/i.test(String(nama));
}
function getJmlTelurItem(item) {
  if (!item || !isMenuIndomie(item)) return 0;
  var t = Number(item.telur) || 0;
  if (t < 0) t = 0;
  if (t > item.qty) t = item.qty;
  return t;
}
function getHargaTelurItem(item) {
  return getJmlTelurItem(item) * HARGA_ADDON_TELUR;
}
function bersihkanCatatanItem(txt) {
  return String(txt || "").replace(/[\r\n]+/g, " ").replace(/,/g, " · ").replace(/[\[\]]/g, "").replace(/\s{2,}/g, " ").trim().slice(0, 60);
}
function getPresetCatatanItem(item) {
  if (isMinuman(item.kategori)) {
    return ["Less Sugar", "Less Ice", "Gula Pisah", "No Ice"];
  }
  if (isMenuIndomie(item)) {
    return ["Pedas", "Sedang", "Tidak Pedas", "Kuah Pisah", "Tanpa Bawang"];
  }
  return ["Pedas", "Tidak Pedas", "Saos Pisah", "Tanpa Bawang"];
}
function escapeAttrHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function formatItemOrderText(i, tagSuhu) {
  var catClean = bersihkanCatatanItem(i.catatan);
  var tagCat = catClean ? " [Cat: " + catClean + "]" : "";
  if (isMenuIndomie(i)) {
    var jmlTelur = getJmlTelurItem(i);
    var normalQty = i.qty - jmlTelur;
    if (jmlTelur > 0 && normalQty > 0) {
      return i.nama + tagCat + " (" + normalQty + "x), " + i.nama + " [Double Telur (2 Telur)]" + tagCat + " (" + jmlTelur + "x)";
    }
    if (jmlTelur > 0) {
      return i.nama + " [Double Telur (2 Telur)]" + tagCat + " (" + jmlTelur + "x)";
    }
  }
  var suhuBadge = "";
  if (tagSuhu && tagSuhu.startsWith(" [")) {
    var suhuValue = tagSuhu.substring(2, tagSuhu.length - 1);
    if (suhuValue === "HOT") {
      suhuBadge = ' <span class="est-badge-suhu hot">HOT</span>';
    } else if (suhuValue === "ICE") {
      suhuBadge = ' <span class="est-badge-suhu ice">ICE</span>';
    }
  }
  return "".concat(i.nama).concat(suhuBadge).concat(tagCat, " (").concat(i.qty, "x)");
}
function toggleDownloadQris() {
  var drawer = document.getElementById("qris-download-drawer");
  var btn = document.getElementById("toggle-qris-dl-btn");
  var terbuka = drawer.classList.toggle("show");
  btn.innerText = terbuka ? "✕ Tutup Opsi Download" : "⬇️ Download Barcode QRIS";
}
function downloadGambarQris() {
  var qrisUrl = "https://newsistim.github.io/kasir-angkringan-AmanLahLek/QRIS.jpg";
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  try {
    fetch(qrisUrl).then(function (res) {
      if (!res.ok) throw new Error("not found");
      return res.blob();
    }).then(function (blob) {
      try {
        var file = new File([blob], "QRIS-Angkringan-AmanLahLek.jpg", {
          type: "image/jpeg"
        });
        if (isIOS && navigator.canShare && navigator.canShare({
          files: [file]
        })) {
          navigator.share({
            files: [file],
            title: "QRIS AmanLahLek"
          }).catch(function () {});
          return;
        }
      } catch (e) {}
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "QRIS-Angkringan-AmanLahLek.jpg";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        return URL.revokeObjectURL(url);
      }, 1500);
      tampilkanToast("✓ Barcode QRIS sedang diunduh!");
    }).catch(function () {
      window.open(qrisUrl, "_blank", "noopener");
      tampilkanToast(isIOS ? "Tekan & tahan gambar QRIS lalu pilih Simpan ke Foto." : "Membuka gambar QRIS untuk disimpan.");
    });
  } catch (e) {
    window.open(qrisUrl, "_blank", "noopener");
  }
}
function prosesUploadBukti(event) {
  var file = event.target.files && event.target.files[0];
  if (!file) return;
  if (file.type && !file.type.startsWith("image/")) {
    tampilkanToast("Pilih file gambar (JPG/PNG) bukti transfer.");
    return;
  }
  var reader = new FileReader();
  reader.onload = function (e) {
    var img = new Image();
    img.onload = function () {
      var maxDim = 560;
      var w = img.width,
        h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round(h * maxDim / w);
          w = maxDim;
        } else {
          w = Math.round(w * maxDim / h);
          h = maxDim;
        }
      }
      var canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      var ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      var compressed = canvas.toDataURL("image/jpeg", 0.55);
      if (compressed.length > 38000) {
        compressed = canvas.toDataURL("image/jpeg", 0.35);
      }
      buktiTransferBase64 = compressed;
      document.getElementById("proof-preview-img").src = compressed;
      document.getElementById("proof-preview-wrap").style.display = "block";
      var box = document.getElementById("cust-proof-box");
      box.classList.remove("error-highlight");
      box.classList.add("has-file");
      tampilkanToast("✓ Bukti pembayaran berhasil dilampirkan!");
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}
function hapusBuktiTransfer() {
  buktiTransferBase64 = "";
  document.getElementById("cust-proof-file").value = "";
  document.getElementById("proof-preview-img").src = "";
  document.getElementById("proof-preview-wrap").style.display = "none";
  var box = document.getElementById("cust-proof-box");
  box.classList.remove("has-file", "error-highlight");
}
function salinRekening(noRek) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(noRek).then(function () {
      return tampilkanToast("✓ No. Rekening Bank JAGO disalin!");
    }).catch(function () {
      return fallbackSalin(noRek);
    });
  } else fallbackSalin(noRek);
}
function fallbackSalin(text) {
  var el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.top = "-9999px";
  el.style.fontSize = "16px";
  document.body.appendChild(el);
  el.focus();
  el.select();
  try {
    el.setSelectionRange(0, el.value.length);
  } catch (e) {}
  try {
    document.execCommand("copy");
    tampilkanToast("✓ No. Rekening Bank JAGO disalin!");
  } catch (e) {}
  document.body.removeChild(el);
}
function muatStokHabisLokal() {
  try {
    var r = localStorage.getItem(STORAGE_STOK_KEY);
    stokHabisMap = r ? JSON.parse(r) || {} : {};
  } catch (e) {
    stokHabisMap = {};
  }
}
function muatBestSellerLokal() {
  try {
    var r = localStorage.getItem(STORAGE_BESTSELLER_KEY);
    bestSellerMap = r ? JSON.parse(r) || {} : {};
  } catch (e) {
    bestSellerMap = {};
  }
}
function muatMemberLokal() {
  try {
    var r = localStorage.getItem(STORAGE_MEMBER_KEY);
    if (r) memberAktif = JSON.parse(r);
  } catch (e) {
    memberAktif = null;
  }
}
function simpanMemberLokal() {
  try {
    if (memberAktif) localStorage.setItem(STORAGE_MEMBER_KEY, JSON.stringify(memberAktif));else localStorage.removeItem(STORAGE_MEMBER_KEY);
  } catch (e) {}
}
function bersihkanNamaMenu(namaAsli) {
  return String(namaAsli || "").replace(/\s*[\(\[]\s*(stok\s*)?(habis|kosong)\s*[\)\]]/gi, "").replace(/\s*[\(\[]\s*best\s*seller\s*[\)\]]/gi, "").replace(/⭐/g, "").trim();
}
function apakahStokHabis(item) {
  var namaBersih = bersihkanNamaMenu(item.nama);
  if (stokHabisMap[namaBersih] === true) return true;
  if (stokHabisMap[namaBersih] === false) return false;
  var namaRaw = String(item.nama || "").toLowerCase();
  if (namaRaw.includes("(habis)") || namaRaw.includes("[habis]") || namaRaw.includes("(kosong)")) return true;
  var st = String(item.status || item.stok || "").toLowerCase().trim();
  return st === "habis" || st === "kosong" || st === "tidak tersedia" || st === "0" || item.habis === true;
}
function apakahBestSeller(item) {
  var namaBersih = bersihkanNamaMenu(item.nama);
  if (bestSellerMap[namaBersih] === true) return true;
  if (bestSellerMap[namaBersih] === false) return false;
  return item.bestSeller === true || /best\s*seller|⭐/i.test(String(item.nama || ""));
}
function cekStokHabisDariServer(item) {
  var namaRaw = String(item.nama || "").toLowerCase();
  if (namaRaw.indexOf("(habis)") !== -1 || namaRaw.indexOf("[habis]") !== -1 || namaRaw.indexOf("(kosong)") !== -1) return true;
  var st = String(item.status !== undefined && item.status !== null ? item.status : item.stok !== undefined && item.stok !== null ? item.stok : "").toLowerCase().trim();
  return st === "habis" || st === "kosong" || st === "tidak tersedia" || st === "0" || st === "false" || item.habis === true;
}
function muatDataMenuDariServer() {
  muatStokHabisLokal();
  muatBestSellerLokal();
  muatBoardGameLokal();
  try {
    fetch(API_URL + "?t=" + Date.now()).then(function (res) {
      return res.json();
    }).then(function (data) {
      var m = Array.isArray(data) ? data : data.menu || [];
      if (m.length > 0) {
        daftarMenu = m;
        var freshStok = {};
        var freshBest = {};
        m.forEach(function (item) {
          var nb = bersihkanNamaMenu(item.nama);
          freshStok[nb] = cekStokHabisDariServer(item);
          freshBest[nb] = item.bestSeller === true || /best\s*seller|⭐/i.test(String(item.nama || ""));
        });
        stokHabisMap = freshStok;
        bestSellerMap = freshBest;
        try {
          localStorage.setItem(STORAGE_STOK_KEY, JSON.stringify(stokHabisMap));
        } catch (e) {}
        try {
          localStorage.setItem(STORAGE_BESTSELLER_KEY, JSON.stringify(bestSellerMap));
        } catch (e) {}
      } else if (daftarMenu.length === 0) {
        daftarMenu = MENU_CADANGAN;
      }
      daftarTambahan = !Array.isArray(data) && data.tambahan && data.tambahan.length > 0 ? data.tambahan : TAMBAHAN_CADANGAN;
      daftarVoucher = !Array.isArray(data) && data.vouchers && data.vouchers.length > 0 ? data.vouchers : VOUCHER_CADANGAN;
      if (!Array.isArray(data) && Array.isArray(data.boardGames)) {
        daftarBoardGame = data.boardGames;
        simpanBoardGameLokal();
      }
      bersihkanPesananYangHabis();
      terapkanFilter();
      renderPromoVoucher();
      renderBoardGameSection();
      tampilkanInfoTambahan(daftarTambahan);
    }).catch(function () {
      if (daftarMenu.length === 0) daftarMenu = MENU_CADANGAN;
      bersihkanPesananYangHabis();
      terapkanFilter();
      renderPromoVoucher();
      renderBoardGameSection();
      tampilkanInfoTambahan(daftarTambahan);
    });
  } catch (e) {}
}
window.addEventListener("storage", function (e) {
  if (!e.key || e.key === STORAGE_STOK_KEY || e.key === STORAGE_BESTSELLER_KEY || e.key === STORAGE_BOARDGAME_KEY) {
    muatStokHabisLokal();
    muatBestSellerLokal();
    muatBoardGameLokal();
    bersihkanPesananYangHabis();
    terapkanFilter();
    renderBoardGameSection();
  }
});
window.addEventListener("focus", muatDataMenuDariServer);
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) muatDataMenuDariServer();
});
window.addEventListener("DOMContentLoaded", function () {
  muatMemberLokal();
  perbaruiUIMember();
  muatDataMenuDariServer();
  setInterval(function () {
    if (!document.hidden) muatDataMenuDariServer();
  }, 30000);
});

// Enhanced 3-Layer Parallax Effect
(function() {
  var pTick = false;
  var scrollY = 0;
  
  function applyParallax() {
    var header = document.querySelector('header');
    if (!header) {
      pTick = false;
      return;
    }
    
    scrollY = window.pageYOffset || document.documentElement.scrollTop;
    
    // Layer 1: Main background glow (slow - 0.15x)
    var bgLayer = document.querySelector('#hero-parallax-bg');
    if (bgLayer) {
      var bgSpeed = 0.15;
      bgLayer.style.transform = 'translateY(' + (scrollY * bgSpeed) + 'px)';
    }
    
    // Layer 2: Decorative circle (medium - 0.3x)
    var decLayer = document.querySelector('#hero-parallax-bg::before');
    if (decLayer) {
      var decSpeed = 0.3;
      decLayer.style.transform = 'translateY(' + (scrollY * decSpeed) + 'px) translateX(' + (scrollY * 0.1) + 'px)';
    }
    
    // Layer 3: Pattern overlay (fast - 0.5x)
    var patLayer = document.querySelector('#hero-parallax-bg::after');
    if (patLayer) {
      var patSpeed = 0.5;
      patLayer.style.transform = 'translateY(' + (scrollY * patSpeed) + 'px)';
    }
    
    // Subtle tilt on header for desktop only
    if (!window.matchMedia('(pointer: coarse)').matches) {
      var tilt = scrollY * 0.002;
      header.style.transform = 'perspective(1000px) rotateX(' + tilt + 'deg)';
    }
    
    pTick = false;
  }
  
  function onParallaxScroll() {
    if (!pTick) {
      pTick = true;
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(function() {
          applyParallax();
        });
      } else {
        setTimeout(applyParallax, 16);
      }
    }
  }
  
  // Initialize getY equivalent
  function getY() {
    return window.pageYOffset || document.documentElement.scrollTop;
  }
  
  // Scroll events - passive for better performance
  window.addEventListener('scroll', onParallaxScroll, { passive: true });
  document.addEventListener('scroll', onParallaxScroll, { passive: true });
  window.addEventListener('touchmove', onParallaxScroll, { passive: true });
  window.addEventListener('load', applyParallax);
  
  // Reduced motion support - disable parallax if user prefers it
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.removeEventListener('scroll', onParallaxScroll, { passive: true });
    document.removeEventListener('scroll', onParallaxScroll, { passive: true });
  }
  
  // Hover pause on desktop - pause animation when user hovers over header
  var header = document.querySelector('header');
  if (header) {
    header.addEventListener('mouseenter', function() {
      pTick = true; // Pause animation on hover
    });
    header.addEventListener('mouseleave', function() {
      pTick = false; // Resume after leave
    });
  }
})();
function perbaruiUIMember() {
  var hb = document.getElementById("member-header-btn"),
    mvb = document.getElementById("my-vouchers-btn");
  if (memberAktif) {
    var t = (memberAktif.claimedVouchers || []).filter(function (v) {
      return v.statusPakai === "Tersedia";
    }).length;
    hb.classList.add("is-member");
    var safeNama = String(memberAktif.nama || "Member").replace(/[<>&"]/g, "");
    var safeHp = String(memberAktif.noHp || "").replace(/[<>&"]/g, "");
    hb.innerHTML = '<span class="mhb-avatar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg></span><span class="mhb-text">' + safeNama + ' (' + safeHp + ')</span><svg class="mhb-chev" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
    mvb.innerText = "Voucher Saya (" + t + ")";
  } else {
    hb.classList.remove("is-member");
    hb.innerHTML = '<span class="mhb-avatar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span><span class="mhb-text">Masuk / Daftar Member</span><svg class="mhb-chev" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
    mvb.innerText = "Dompet Voucher (0)";
  }
  renderPromoVoucher();
}
function renderPromoVoucher() {
  var grid = document.getElementById("promo-grid");
  grid.innerHTML = "";
  var klaimList = memberAktif && memberAktif.claimedVouchers ? memberAktif.claimedVouchers : [];
  daftarVoucher.forEach(function (v) {
    var match = klaimList.find(function (c) {
      return c.kode === v.kode;
    });
    var labelDiskon = v.jenis === "PERSEN" ? "Diskon ".concat(v.nilai, "%") : "Potongan Rp ".concat(Number(v.nilai).toLocaleString("id-ID"));
    var minText = v.minBelanja > 0 ? "Min. belanja Rp ".concat(Number(v.minBelanja).toLocaleString("id-ID")) : "Tanpa minimal belanja";
    var kuotaNum = Number(v.kuota || 0);
    var btnClass = "claim-btn",
      btnText = "🎟️ Klaim Voucher",
      disabled = false;
    if (match) {
      if (match.statusPakai === "Terpakai") {
        btnClass = "claim-btn used";
        btnText = "Sudah Dipakai";
        disabled = true;
      } else {
        btnClass = "claim-btn claimed";
        btnText = "✓ Sudah Diklaim";
        disabled = true;
      }
    } else if (kuotaNum <= 0) {
      btnClass = "claim-btn used";
      btnText = "Kuota Habis";
      disabled = true;
    }
    var quotaChipClass = kuotaNum <= 0 ? "voucher-meta-chip empty-quota" : "voucher-meta-chip";
    var card = document.createElement("div");
    card.className = "voucher-card";
    card.innerHTML = "<div><span class=\"voucher-code-pill\">".concat(v.kode, "</span><div class=\"voucher-title\">").concat(v.judul, "</div><div class=\"voucher-meta-chips\"><span class=\"voucher-meta-chip\">").concat(labelDiskon, "</span><span class=\"voucher-meta-chip\">").concat(minText, "</span><span class=\"").concat(quotaChipClass, "\">Kuota: ").concat(kuotaNum, "</span></div></div><button type=\"button\" class=\"").concat(btnClass, "\" ").concat(disabled ? "disabled" : "", ">").concat(btnText, "</button>");
    if (!disabled) card.querySelector("button").addEventListener("click", function () {
      return klaimVoucher(v);
    });
    grid.appendChild(card);
  });
}
function klaimVoucher(v) {
  if (!memberAktif) {
    tampilkanToast("👤 Masuk atau daftar akun member dulu");
    bukaModalMember();
    return;
  }
  try {
    fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "klaimVoucher",
        noHp: memberAktif.noHp,
        kodeVoucher: v.kode
      })
    }).then(function (res) {
      return res.json();
    }).then(function (data) {
      if (data.success) {
        memberAktif.claimedVouchers = data.claimedVouchers || [];
        simpanMemberLokal();
        perbaruiUIMember();
        if (typeof sinkronTokenPushSekarang === 'function') sinkronTokenPushSekarang();
        tampilkanToast("\u2713 Voucher ".concat(v.kode, " diklaim!"));
      } else tampilkanToast(data.message || "Gagal klaim voucher.");
    }).catch(function () {
      return tampilkanToast("Gagal terhubung ke server.");
    });
  } catch (e) {}
}
function bukaModalMember() {
  document.getElementById("member-auth-msg").style.display = "none";
  if (memberAktif) {
    document.getElementById("member-auth-view").style.display = "none";
    document.getElementById("member-profile-view").style.display = "block";
    document.getElementById("profile-name-label").innerText = "Halo, ".concat(memberAktif.nama);
    document.getElementById("profile-phone-label").innerText = "No. WhatsApp: ".concat(memberAktif.noHp);
    var list = document.getElementById("profile-voucher-list"),
      items = memberAktif.claimedVouchers || [];
    list.innerHTML = items.length === 0 ? "<div style=\"font-size:0.84rem; color:var(--espresso-600); padding:10px 0;\">Belum ada voucher diklaim.</div>" : items.map(function (v) {
      return "<div class=\"est-row\"><div class=\"est-row-top\"><div><strong>".concat(v.kode, "</strong> \u2014 ").concat(v.judul, "</div><span class=\"addon-pill\">").concat(v.statusPakai, "</span></div></div>");
    }).join("");
  } else {
    document.getElementById("member-profile-view").style.display = "none";
    document.getElementById("member-auth-view").style.display = "block";
  }
  document.getElementById("member-modal").classList.add("show");
}
function tutupModalMember() {
  document.getElementById("member-modal").classList.remove("show");
}
function ubahTabAuth(m) {
  modeAuth = m;
  document.getElementById("tab-login-member").classList.toggle("active", m === "login");
  document.getElementById("tab-register-member").classList.toggle("active", m === "register");
  document.getElementById("register-name-group").style.display = m === "register" ? "block" : "none";
  document.getElementById("auth-submit-btn").innerText = m === "register" ? "Daftar & Masuk" : "Masuk ke Akun Member";
}
function prosesAuthPelanggan() {
  var nama = String(document.getElementById("member-name").value || "").trim().replace(/[<>&"]/g, "");
  var noHp = String(document.getElementById("member-phone").value || "").trim().replace(/[^0-9+]/g, "");
  var pin = String(document.getElementById("member-pin").value || "").trim();
  var msg = document.getElementById("member-auth-msg"),
    btn = document.getElementById("auth-submit-btn");
  if (!noHp || pin.length < 4 || modeAuth === "register" && !nama) {
    msg.innerText = "Lengkapi semua kolom (PIN min 4 angka).";
    msg.style.color = "var(--danger-text)";
    msg.style.display = "block";
    return;
  }
  btn.disabled = true;
  btn.innerText = "Memproses...";
  try {
    fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: modeAuth === "register" ? "registerPelanggan" : "loginPelanggan",
        nama: nama,
        noHp: noHp,
        pin: pin
      })
    }).then(function (res) {
      return res.json();
    }).then(function (data) {
      btn.disabled = false;
      btn.innerText = modeAuth === "register" ? "Daftar & Masuk" : "Masuk ke Akun Member";
      if (data.success) {
        memberAktif = {
          noHp: data.pelanggan.noHp,
          nama: data.pelanggan.nama,
          claimedVouchers: data.claimedVouchers || []
        };
        simpanMemberLokal();
        perbaruiUIMember();
        bukaModalMember();
        tampilkanToast("\u2713 Selamat datang, ".concat(memberAktif.nama, "!"));
      } else {
        msg.innerText = data.message || "Gagal.";
        msg.style.color = "var(--danger-text)";
        msg.style.display = "block";
      }
    }).catch(function () {
      btn.disabled = false;
      msg.innerText = "Gagal terhubung ke server.";
      msg.style.display = "block";
    });
  } catch (e) {}
}
function logoutPelanggan() {
  memberAktif = null;
  simpanMemberLokal();
  perbaruiUIMember();
  tutupModalMember();
}
function tampilkanInfoTambahan() {
  var box = document.getElementById("addon-box");
  if (!box) return;
  var thermoSvg = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>';
  var flameSvg = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';
  var snowSvg = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="m20 16-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"/></svg>';
  box.innerHTML =
    '<div class="addon-top-row">' +
      '<span class="addon-emblem" aria-hidden="true">' + thermoSvg + '</span>' +
      '<div class="addon-copy">' +
        '<div class="addon-title-line"><strong>Pilihan Suhu Minuman</strong><span class="addon-req-pill">Wajib</span></div>' +
        '<span class="addon-sub-line">Pilih varian HOT atau ICE sebelum mengirim pesanan</span>' +
      '</div>' +
    '</div>' +
    '<div class="addon-pills-row">' +
      '<span class="addon-pill addon-pill-hot">' + flameSvg + '<strong>HOT</strong><span class="addon-pill-note">Gratis</span></span>' +
      '<span class="addon-pill addon-pill-ice">' + snowSvg + '<strong>ICE</strong><span class="addon-pill-note">Gratis · Mineral +2rb</span></span>' +
    '</div>';
  box.style.display = "flex";
}
function bersihkanPesananYangHabis() {
  catatanPesanan = catatanPesanan.filter(function (p) {
    return !daftarMenu.find(function (m) {
      return bersihkanNamaMenu(m.nama) === p.nama && apakahStokHabis(m);
    });
  });
  perbaruiBarEstimasi();
}
function bukaLoginKasir() {
  window.location.href = "https://newsistim.github.io/kasir-angkringan-AmanLahLek/kasir.html";
}
function pilihKategori(kat, btnEl) {
  kategoriAktif = kat;
  document.querySelectorAll(".cat-btn").forEach(function (b) {
    return b.classList.remove("active");
  });
  btnEl.classList.add("active");
  terapkanFilter();
}
function resetCari() {
  document.getElementById("search-input").value = "";
  document.getElementById("clear-search-btn").style.display = "none";
  terapkanFilter();
}
function terapkanFilter() {
  var rawKw = document.getElementById("search-input").value || "";
  var kw = rawKw.trim().toLowerCase();
  var isSearching = kw.length > 0;
  var isFilteringCat = kategoriAktif !== "Semua";
  document.getElementById("clear-search-btn").style.display = rawKw.length > 0 ? "inline-flex" : "none";

  if (document.body) {
    if (isSearching) {
      document.body.classList.add("is-searching");
    } else {
      document.body.classList.remove("is-searching");
    }
    if (isFilteringCat) {
      document.body.classList.add("is-filtering-cat");
    } else {
      document.body.classList.remove("is-filtering-cat");
    }
  }

  var hasil = daftarMenu.filter(function (item) {
    return bersihkanNamaMenu(item.nama).toLowerCase().indexOf(kw) !== -1 && (kategoriAktif === "Semua" || (item.kategori || "").trim().toLowerCase() === kategoriAktif.toLowerCase());
  });

  var statusBar = document.getElementById("search-status-bar");
  if (statusBar) {
    if (isSearching) {
      var safeKw = rawKw.trim().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      var catSuffix = isFilteringCat ? " di kategori <strong>" + kategoriAktif + "</strong>" : "";
      statusBar.innerHTML =
        '<span class="search-status-text">Menampilkan <strong>' + hasil.length + ' menu</strong> untuk &ldquo;' + safeKw + '&rdquo;' + catSuffix + '</span>' +
        '<button type="button" class="search-status-reset" onclick="resetCari()">Reset</button>';
      statusBar.style.display = "flex";
    } else {
      statusBar.style.display = "none";
      statusBar.innerHTML = "";
    }
  }

  renderBestSellerSection(hasil);
  renderMenuTerkelompok(hasil);
  if (typeof window.rebuildScrollDots === "function") setTimeout(window.rebuildScrollDots, 60);
}
function hitungQtyMenu(n) {
  return catatanPesanan.filter(function (i) {
    return i.nama === n;
  }).reduce(function (s, i) {
    return s + i.qty;
  }, 0);
}
function tambahKeEstimasi(item) {
  var namaBersih = bersihkanNamaMenu(item.nama);
  if (apakahStokHabis(item)) {
    tampilkanToast("\uD83D\uDEAB Maaf, stok ".concat(namaBersih, " sedang habis"));
    return;
  }
  var minuman = isMinuman(item.kategori);
  var idx = catatanPesanan.findIndex(function (i) {
    return i.nama === namaBersih && (!minuman || i.suhu === "");
  });
  if (idx !== -1) {
    catatanPesanan[idx].qty++;
  } else {
    catatanPesanan.push({
      id: item.id || namaBersih,
      nama: namaBersih,
      kategori: item.kategori || "",
      hargaDasar: Number(item.harga),
      qty: 1,
      suhu: minuman ? "" : "N/A",
      telur: 0,
      addons: []
    });
  }
  perbaruiBarEstimasi();
  terapkanFilter();
}
function kurangiDariEstimasi(item) {
  var namaBersih = bersihkanNamaMenu(item.nama);
  var idx = -1;
  for (var i = catatanPesanan.length - 1; i >= 0; i--) {
    if (catatanPesanan[i].nama === namaBersih && catatanPesanan[i].suhu === "") {
      idx = i;
      break;
    }
  }
  if (idx === -1) {
    for (var j = catatanPesanan.length - 1; j >= 0; j--) {
      if (catatanPesanan[j].nama === namaBersih) {
        idx = j;
        break;
      }
    }
  }
  if (idx === -1) return;
  catatanPesanan[idx].qty--;
  if (catatanPesanan[idx].qty <= 0) {
    catatanPesanan.splice(idx, 1);
  } else if (isMenuIndomie(catatanPesanan[idx]) && (Number(catatanPesanan[idx].telur) || 0) > catatanPesanan[idx].qty) {
    catatanPesanan[idx].telur = catatanPesanan[idx].qty;
  }
  perbaruiBarEstimasi();
  terapkanFilter();
}
function aturSemuaSuhuEstimasi(suhuBaru) {
  var hasil = [];
  catatanPesanan.forEach(function (item) {
    if (isMinuman(item.kategori)) {
      var hargaIceItem = getHargaIce(item);
      item.suhu = suhuBaru;
      item.addons = suhuBaru === "ICE" ? [{
        nama: "ICE",
        harga: hargaIceItem
      }] : [];
    }
    var existing = hasil.find(function (x) {
      return x.nama === item.nama && x.suhu === item.suhu;
    });
    if (existing) {
      existing.qty += item.qty;
    } else {
      hasil.push(item);
    }
  });
  catatanPesanan = hasil;
  perbaruiBarEstimasi();
  renderIsiModalEstimasi();
  terapkanFilter();
  tampilkanToast(suhuBaru === "ICE" ? "🧊 Semua minuman diatur ke ICE" : "🔥 Semua minuman diatur ke HOT");
}
function pilihSuhuEstimasi(rIdx, suhuBaru) {
  var item = catatanPesanan[rIdx];
  if (!item || !isMinuman(item.kategori)) return;
  var hargaIce = getHargaIce(item);
  var sameIdx = catatanPesanan.findIndex(function (x, i) {
    return i !== rIdx && x.nama === item.nama && x.suhu === suhuBaru;
  });
  if (sameIdx !== -1) {
    catatanPesanan[sameIdx].qty += item.qty;
    catatanPesanan.splice(rIdx, 1);
  } else {
    item.suhu = suhuBaru;
    item.addons = suhuBaru === "ICE" ? [{
      nama: "ICE",
      harga: hargaIce
    }] : [];
  }
  perbaruiBarEstimasi();
  renderIsiModalEstimasi();
  terapkanFilter();
}
function ubahTelurEstimasi(rIdx, delta) {
  var item = catatanPesanan[rIdx];
  if (!item || !isMenuIndomie(item)) return;
  var next = (Number(item.telur) || 0) + Number(delta || 0);
  if (next < 0) next = 0;
  if (next > item.qty) next = item.qty;
  item.telur = next;
  item.addons = [];
  perbaruiBarEstimasi();
  renderIsiModalEstimasi();
  terapkanFilter();
}
function pilihTelurEstimasi(rIdx, jmlTelur) {
  var item = catatanPesanan[rIdx];
  if (!item || !isMenuIndomie(item)) return;
  var current = Number(item.telur) || 0;
  ubahTelurEstimasi(rIdx, current > 0 ? -current : 1);
}
function ubahQtyEstimasi(rIdx, delta) {
  if (!catatanPesanan[rIdx]) return;
  catatanPesanan[rIdx].qty += delta;
  if (catatanPesanan[rIdx].qty <= 0) {
    catatanPesanan.splice(rIdx, 1);
  } else if (isMenuIndomie(catatanPesanan[rIdx]) && (Number(catatanPesanan[rIdx].telur) || 0) > catatanPesanan[rIdx].qty) {
    catatanPesanan[rIdx].telur = catatanPesanan[rIdx].qty;
  }
  perbaruiBarEstimasi();
  renderIsiModalEstimasi();
  terapkanFilter();
}
function resetEstimasi() {
  catatanPesanan = [];
  perbaruiBarEstimasi();
  tutupModalEstimasi();
  terapkanFilter();
}
function hitungTotalSemuaEstimasi() {
  return catatanPesanan.reduce(function (t, i) {
    return t + (i.hargaDasar + i.addons.reduce(function (s, a) {
      return s + Number(a.harga);
    }, 0)) * i.qty + getHargaTelurItem(i);
  }, 0);
}
function perbaruiBarEstimasi() {
  var bar = document.getElementById("estimator-bar"),
    totalQty = catatanPesanan.reduce(function (s, i) {
      return s + i.qty;
    }, 0),
    totalHarga = hitungTotalSemuaEstimasi();
  if (totalQty > 0) {
    document.getElementById("estimator-count").innerText = "".concat(totalQty, " Menu Dipilih");
    document.getElementById("estimator-total").innerText = "Rp ".concat(totalHarga.toLocaleString("id-ID"));
    bar.classList.add("show");
  } else bar.classList.remove("show");
  if (typeof perbaruiPosisiLiveChat === "function") perbaruiPosisiLiveChat();
}
function pilihMejaPelanggan(val) {
  document.getElementById("cust-table-number").value = val;
  sinkronMejaPelanggan();
}
function sinkronMejaPelanggan() {
  var v = document.getElementById("cust-table-number").value.trim().toLowerCase();
  document.querySelectorAll("#estimator-modal .table-chip").forEach(function (c) {
    return c.classList.toggle("active", c.getAttribute("data-meja").toLowerCase() === v);
  });
}
function pilihBayarPelanggan(metode) {
  metodeBayarPelanggan = metode;
  document.querySelectorAll(".cust-pay-pill").forEach(function (p) {
    return p.classList.toggle("active", p.getAttribute("data-cpay") === metode);
  });
  document.getElementById("cust-pay-qris").style.display = metode === "QRIS" ? "block" : "none";
  document.getElementById("cust-pay-transfer").style.display = metode === "Transfer" ? "block" : "none";
  document.getElementById("cust-pay-tunai").style.display = metode === "Tunai" ? "block" : "none";
  document.getElementById("cust-proof-box").style.display = metode === "QRIS" || metode === "Transfer" ? "block" : "none";
  document.getElementById("cust-proof-box").classList.remove("error-highlight");
  var btn = document.getElementById("submit-order-btn");
  if (metode === "QRIS") btn.innerHTML = '<svg class="cta-svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>Saya Sudah Bayar via QRIS &amp; Kirim Pesanan</span><svg class="cta-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'; else if (metode === "Transfer") btn.innerHTML = '<svg class="cta-svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>Saya Sudah Transfer Bank JAGO &amp; Kirim Pesanan</span><svg class="cta-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'; else btn.innerHTML = '<svg class="cta-svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg><span>Kirim Pesanan &amp; Bayar Tunai di Kasir</span><svg class="cta-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
}
function bukaModalEstimasi() {
  document.getElementById("order-modal-title").innerHTML = '<svg class="ui-svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-3px;margin-right:7px;"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><span>Konfirmasi Pesanan Anda</span>';
  document.getElementById("order-form-view").style.display = "block";
  document.getElementById("order-sent-view").style.display = "none";
  if (memberAktif && !document.getElementById("cust-order-name").value.trim()) document.getElementById("cust-order-name").value = memberAktif.nama;
  isiDropdownVoucherEstimasi();
  renderIsiModalEstimasi();
  pilihBayarPelanggan("QRIS");
  document.getElementById("estimator-modal").classList.add("show");
}
function tutupModalEstimasi() {
  document.getElementById("estimator-modal").classList.remove("show");
}
function isiDropdownVoucherEstimasi() {
  var box = document.getElementById("est-voucher-box"),
    sel = document.getElementById("est-voucher-select");
  var t = memberAktif && memberAktif.claimedVouchers ? memberAktif.claimedVouchers.filter(function (v) {
    return v.statusPakai === "Tersedia";
  }) : [];
  if (!memberAktif || t.length === 0) {
    box.style.display = "none";
    sel.innerHTML = "<option value=\"\">-- Tidak pakai voucher --</option>";
    return;
  }
  box.style.display = "block";
  sel.innerHTML = "<option value=\"\">-- Tidak pakai voucher --</option>" + t.map(function (v) {
    return "<option value=\"".concat(v.kode, "\">").concat(v.kode, " (").concat(v.judul, ")</option>");
  }).join("");
}
function hitungRincianOrder() {
  var subtotal = hitungTotalSemuaEstimasi(),
    kode = document.getElementById("est-voucher-select").value;
  var diskon = 0;
  if (kode && memberAktif) {
    var vObj = (memberAktif.claimedVouchers || []).find(function (v) {
      return v.kode === kode;
    });
    if (vObj && subtotal >= Number(vObj.minBelanja || 0)) diskon = vObj.jenis === "PERSEN" ? Math.min(subtotal, Math.round(subtotal * vObj.nilai / 100)) : Math.min(subtotal, vObj.nilai);
  }
  return {
    subtotal: subtotal,
    kodeVoucher: diskon > 0 ? kode : "",
    diskon: diskon,
    totalAkhir: Math.max(0, subtotal - diskon)
  };
}
function renderIsiModalEstimasi() {
  var listEl = document.getElementById("est-list-container");
  if (catatanPesanan.length === 0) {
    tutupModalEstimasi();
    return;
  }
  listEl.innerHTML = "";
  var minumanItems = catatanPesanan.filter(function (i) {
    return isMinuman(i.kategori);
  });
  var shortcutBar = document.getElementById("est-temp-shortcut");
  if (shortcutBar) {
    if (minumanItems.length > 0) {
      shortcutBar.classList.add("show");
      var semuaHot = minumanItems.every(function (i) {
        return i.suhu === "HOT";
      });
      var semuaIce = minumanItems.every(function (i) {
        return i.suhu === "ICE";
      });
      var adaIceBerbayar = minumanItems.some(function (i) {
        return getHargaIce(i) > 0;
      });
      document.getElementById("est-all-hot-btn").classList.toggle("active", semuaHot);
      document.getElementById("est-all-ice-btn").classList.toggle("active", semuaIce);
      document.getElementById("est-all-ice-btn").innerHTML = '<svg class="ui-svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:5px;"><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="m20 16-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"/></svg>' + (adaIceBerbayar ? "Semua ICE (Mineral +2rb)" : "Semua ICE (Gratis)");
    } else {
      shortcutBar.classList.remove("show");
    }
  }
  catatanPesanan.forEach(function (item, rIdx) {
    var minuman = isMinuman(item.kategori);
    var indomie = isMenuIndomie(item);
    var jmlTelur = getJmlTelurItem(item);
    var hargaIceItem = getHargaIce(item);
    var labelIceBtn = '<svg class="ui-svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:5px;"><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="m20 16-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"/></svg>' + (hargaIceItem > 0 ? "ICE (+Rp " + hargaIceItem.toLocaleString("id-ID") + ")" : "ICE (Gratis)");
    var belumPilihSuhu = minuman && !item.suhu;
    var sub = (item.hargaDasar + item.addons.reduce(function (s, a) {
      return s + Number(a.harga);
    }, 0)) * item.qty + getHargaTelurItem(item);
    var lbl = "";
    if (minuman) {
      if (item.suhu === "HOT") lbl = " <span class=\"est-badge-suhu hot\">HOT</span>";else if (item.suhu === "ICE") lbl = " <span class=\"est-badge-suhu ice\">ICE</span>";else lbl = " <span class=\"est-badge-suhu req\">Pilih Suhu</span>";
    } else if (indomie) {
      if (jmlTelur > 0) {
        lbl = " <span style=\"color:#9c6200; font-size:0.78rem; font-weight:800;\">[Double Telur (2 Telur)" + (item.qty > 1 ? " × " + jmlTelur + " porsi" : "") + "]</span>";
      } else {
        lbl = " <span style=\"color:#6d5a47; font-size:0.75rem; font-weight:600;\">(Sudah 1 Telur)</span>";
      }
    }
    var tempHTML = minuman ? "<div class=\"est-addons\">\n            <span class=\"temp-req-label\">Suhu *:</span>\n            <button type=\"button\" class=\"est-temp-chip ".concat(item.suhu === 'HOT' ? 'selected-hot' : '', "\" data-row=\"").concat(rIdx, "\" data-suhu=\"HOT\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" width=\"13\" height=\"13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"display:inline-block;vertical-align:-2px;margin-right:5px;\"><path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\"/></svg>HOT (Gratis)</button>\n            <button type=\"button\" class=\"est-temp-chip ").concat(item.suhu === 'ICE' ? 'selected-ice' : '', "\" data-row=\"").concat(rIdx, "\" data-suhu=\"ICE\">").concat(labelIceBtn, "</button>" + (belumPilihSuhu ? "<div class=\"est-temp-guide-note\">Ketuk tombol HOT atau ICE di atas untuk memilih suhu minuman ini.</div>" : "") + "\n          </div>") : "";
    var eggHTML = "";
    if (indomie) {
      if (item.qty <= 1) {
        eggHTML = "<div class=\"est-egg-addons\">" +
          "<span class=\"egg-req-label\">Sudah termasuk 1 telur · Mau 2 telur?</span>" +
          "<button type=\"button\" class=\"est-egg-chip " + (jmlTelur === 1 ? "selected-egg" : "") + "\" data-row=\"" + rIdx + "\" data-egg-delta=\"" + (jmlTelur === 1 ? "-1" : "1") + "\">" + (jmlTelur === 1 ? "\u2713 Double Telur (2 Telur)" : "Double Telur / 2 Telur (+Rp 3.000)") + "</button>" +
          "</div>";
      } else {
        var extraCostTxt = jmlTelur > 0 ? " (+Rp " + (jmlTelur * HARGA_ADDON_TELUR).toLocaleString("id-ID") + ")" : " (+Rp 3.000/porsi)";
        eggHTML = "<div class=\"est-egg-addons\">" +
          "<span class=\"egg-req-label\">Porsi Double Telur (2 Telur):</span>" +
          "<div class=\"est-qty-box\" style=\"display:inline-flex;align-items:center;margin-right:6px;\">" +
            "<button type=\"button\" class=\"est-step-btn est-egg-step\" data-row=\"" + rIdx + "\" data-egg-delta=\"-1\">\u2212</button>" +
            "<span style=\"min-width:46px;text-align:center;font-size:0.76rem;font-weight:800;color:#4A3326;\">" + jmlTelur + " / " + item.qty + "</span>" +
            "<button type=\"button\" class=\"est-step-btn est-egg-step\" data-row=\"" + rIdx + "\" data-egg-delta=\"1\">+</button>" +
          "</div>" +
          "<span style=\"font-size:0.73rem;font-weight:700;color:" + (jmlTelur > 0 ? "#9c6200" : "#7A6758") + ";\">" + extraCostTxt + "</span>" +
          "</div>";
      }
    }
    var noteVal = String(item.catatan || "").trim();
    var noteOpen = Boolean(item.catatanOpen);
    var presets = getPresetCatatanItem(item);
    var noteLower = noteVal.toLowerCase();
    var chipsHTML = "";
    for (var pi = 0; pi < presets.length; pi++) {
      var pTxt = presets[pi];
      var isAct = noteLower.indexOf(pTxt.toLowerCase()) !== -1;
      chipsHTML += "<button type=\"button\" class=\"est-note-chip" + (isAct ? " active" : "") + "\" data-row=\"" + rIdx + "\" data-preset=\"" + escapeAttrHtml(pTxt) + "\">" + escapeAttrHtml(pTxt) + "</button>";
    }
    var penSvg = "<svg class=\"ui-svg\" viewBox=\"0 0 24 24\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z\"/></svg>";
    var toggleLabel = noteVal ? "<span class=\"est-note-preview\">Catatan: " + escapeAttrHtml(noteVal) + "</span>" : "<span>+ Catatan Cepat</span>";
    var clearBtnHTML = noteVal ? "<button type=\"button\" class=\"est-note-clear\" data-row=\"" + rIdx + "\">Hapus</button>" : "";
    var noteHTML = "<div class=\"est-note-wrap\">" +
      "<div class=\"est-note-bar\">" +
        "<button type=\"button\" class=\"est-note-toggle" + (noteVal ? " has-note" : "") + "\" data-row=\"" + rIdx + "\">" + penSvg + toggleLabel + "</button>" +
        clearBtnHTML +
      "</div>" +
      "<div class=\"est-note-drawer" + (noteOpen ? " open" : "") + "\">" +
        "<div class=\"est-note-chips\">" + chipsHTML + "</div>" +
        "<input type=\"text\" class=\"est-note-input\" data-row=\"" + rIdx + "\" maxlength=\"60\" placeholder=\"Tulis catatan singkat (opsional)...\" value=\"" + escapeAttrHtml(noteVal) + "\">" +
      "</div>" +
    "</div>";
    var row = document.createElement("div");
    row.className = "est-row" + (belumPilihSuhu ? " missing-temp" : "");
    row.innerHTML = "<div class=\"est-row-top\"><div><strong>".concat(item.nama, "</strong>").concat(lbl, "<br><small style=\"color:var(--espresso-600); font-weight:700;\">Rp ").concat(sub.toLocaleString("id-ID"), "</small></div><div class=\"est-qty-box\"><button type=\"button\" class=\"est-step-btn\" data-row=\"").concat(rIdx, "\" data-delta=\"-1\">\u2212</button><span style=\"min-width:20px; text-align:center; font-weight:800;\">").concat(item.qty, "</span><button type=\"button\" class=\"est-step-btn\" data-row=\"").concat(rIdx, "\" data-delta=\"1\">+</button></div></div>").concat(tempHTML).concat(eggHTML).concat(noteHTML);
    row.querySelectorAll(".est-step-btn").forEach(function (b) {
      return b.addEventListener("click", function () {
        return ubahQtyEstimasi(Number(b.getAttribute("data-row")), Number(b.getAttribute("data-delta")));
      });
    });
    row.querySelectorAll(".est-temp-chip").forEach(function (c) {
      return c.addEventListener("click", function () {
        return pilihSuhuEstimasi(Number(c.getAttribute("data-row")), c.getAttribute("data-suhu"));
      });
    });
    row.querySelectorAll(".est-egg-chip, .est-egg-step").forEach(function (eg) {
      return eg.addEventListener("click", function () {
        return ubahTelurEstimasi(Number(eg.getAttribute("data-row")), Number(eg.getAttribute("data-egg-delta")));
      });
    });
    var noteToggleBtn = row.querySelector(".est-note-toggle");
    if (noteToggleBtn) {
      noteToggleBtn.addEventListener("click", function () {
        var idxRow = Number(noteToggleBtn.getAttribute("data-row"));
        if (catatanPesanan[idxRow]) {
          catatanPesanan[idxRow].catatanOpen = !catatanPesanan[idxRow].catatanOpen;
          renderIsiModalEstimasi();
        }
      });
    }
    var noteClearBtn = row.querySelector(".est-note-clear");
    if (noteClearBtn) {
      noteClearBtn.addEventListener("click", function () {
        var idxRow = Number(noteClearBtn.getAttribute("data-row"));
        if (catatanPesanan[idxRow]) {
          catatanPesanan[idxRow].catatan = "";
          renderIsiModalEstimasi();
        }
      });
    }
    row.querySelectorAll(".est-note-chip").forEach(function (nc) {
      nc.addEventListener("click", function () {
        var idxRow = Number(nc.getAttribute("data-row"));
        var preset = nc.getAttribute("data-preset");
        if (!catatanPesanan[idxRow]) return;
        var cur = String(catatanPesanan[idxRow].catatan || "").trim();
        var parts = cur ? cur.split(/\s*[\u00B7,]\s*/).filter(Boolean) : [];
        var foundIdx = -1;
        for (var k = 0; k < parts.length; k++) {
          if (parts[k].toLowerCase() === preset.toLowerCase()) {
            foundIdx = k;
            break;
          }
        }
        if (foundIdx !== -1) {
          parts.splice(foundIdx, 1);
        } else {
          parts.push(preset);
        }
        catatanPesanan[idxRow].catatan = parts.join(" · ").slice(0, 60);
        catatanPesanan[idxRow].catatanOpen = true;
        renderIsiModalEstimasi();
      });
    });
    var noteInputEl = row.querySelector(".est-note-input");
    if (noteInputEl) {
      noteInputEl.addEventListener("input", function () {
        var idxRow = Number(noteInputEl.getAttribute("data-row"));
        if (!catatanPesanan[idxRow]) return;
        catatanPesanan[idxRow].catatan = noteInputEl.value;
        var tBtn = row.querySelector(".est-note-toggle");
        if (tBtn) {
          var v = String(noteInputEl.value || "").trim();
          tBtn.className = "est-note-toggle" + (v ? " has-note" : "");
          tBtn.innerHTML = penSvg + (v ? "<span class=\"est-note-preview\">Catatan: " + escapeAttrHtml(v) + "</span>" : "<span>+ Catatan Cepat</span>");
        }
      });
    }
    listEl.appendChild(row);
  });
  var r = hitungRincianOrder();
  if (r.diskon > 0) {
    document.getElementById("est-discount-line").style.display = "flex";
    document.getElementById("est-discount-val").innerText = "-Rp ".concat(r.diskon.toLocaleString("id-ID"));
  } else document.getElementById("est-discount-line").style.display = "none";
  document.getElementById("modal-est-total").innerText = "Rp ".concat(r.totalAkhir.toLocaleString("id-ID"));
}
function kirimPesananKeKasir() {
  if (typeof window.apakahTokoBukaPelanggan === "function") {
    var cekToko = window.apakahTokoBukaPelanggan();
    if (!cekToko.isOpen) {
      tampilkanToast("Maaf, Angkringan sedang tutup. Jam buka: " + cekToko.openTime + " – " + cekToko.closeTime + " WIB.");
      return;
    }
  }
  var missingList = [];
  var itemBelumPilihSuhu = catatanPesanan.find(function (i) {
    return isMinuman(i.kategori) && !i.suhu;
  });
  var nameInputEl = document.getElementById("cust-order-name");
  var tableInputEl = document.getElementById("cust-table-number");
  var atasNama = nameInputEl ? nameInputEl.value.trim() : "";
  var rawMeja = tableInputEl ? tableInputEl.value.trim() : "";
  var butuhBukti = (metodeBayarPelanggan === "QRIS" || metodeBayarPelanggan === "Transfer") && !buktiTransferBase64;

  if (itemBelumPilihSuhu) missingList.push("Pilih suhu HOT atau ICE untuk " + itemBelumPilihSuhu.nama);
  if (!atasNama) missingList.push("Isi Atas Nama Pemesan");
  if (!rawMeja) missingList.push("Pilih Nomor Meja (1–6) atau Bungkus");
  if (butuhBukti) missingList.push("Unggah foto/screenshot bukti transfer " + metodeBayarPelanggan);

  if (missingList.length > 0) {
    if (typeof window.tampilkanPetunjukCheckout === "function") {
      window.tampilkanPetunjukCheckout(missingList, {
        missingTemp: Boolean(itemBelumPilihSuhu),
        missingName: !atasNama,
        missingTable: !rawMeja,
        missingProof: butuhBukti
      });
    }
    if (itemBelumPilihSuhu) {
      renderIsiModalEstimasi();
      setTimeout(function () {
        var rowMiss = document.querySelector("#est-list-container .est-row.missing-temp");
        if (rowMiss) {
          rowMiss.classList.add("guide-focus", "guide-shake");
          rowMiss.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(function () { rowMiss.classList.remove("guide-shake"); }, 450);
        }
      }, 40);
      tampilkanToast("Pilih suhu HOT atau ICE dulu untuk " + itemBelumPilihSuhu.nama + ".");
      return;
    }
    if (!atasNama) {
      if (nameInputEl) {
        nameInputEl.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(function () { try { nameInputEl.focus(); } catch (e) {} }, 250);
      }
      tampilkanToast("Silakan isi Atas Nama Pemesan terlebih dahulu.");
      return;
    }
    if (!rawMeja) {
      if (tableInputEl) {
        tableInputEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      tampilkanToast("Pilih Nomor Meja (1–6) atau Bungkus terlebih dahulu.");
      return;
    }
    if (butuhBukti) {
      var box = document.getElementById("cust-proof-box");
      if (box) {
        box.classList.add("error-highlight", "guide-shake");
        box.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(function () { box.classList.remove("guide-shake"); }, 450);
      }
      tampilkanToast("Unggah foto/screenshot bukti pembayaran terlebih dahulu.");
      return;
    }
  } else if (typeof window.bersihkanPetunjukCheckout === "function") {
    window.bersihkanPetunjukCheckout("all");
  }
  var mejaLabel = rawMeja.toLowerCase() === "bungkus" ? "Bungkus" : rawMeja.toLowerCase().startsWith("meja") ? rawMeja : "Meja ".concat(rawMeja);
  var detailItems = catatanPesanan.map(function (i) {
    var tagSuhu = isMinuman(i.kategori) && i.suhu ? " [".concat(i.suhu, "]") : "";
    return formatItemOrderText(i, tagSuhu);
  }).join(", ");
  var r = hitungRincianOrder(),
    noHp = memberAktif ? memberAktif.noHp : "";
  var statusBayar = metodeBayarPelanggan === "Tunai" ? "Belum Dibayar" : "Menunggu Cek Kasir";
  var buktiKirim = metodeBayarPelanggan === "Tunai" ? "" : buktiTransferBase64;
  var btn = document.getElementById("submit-order-btn");
  btn.disabled = true;
  btn.innerText = "Mengirim ke kasir...";
  var simpanLokalDanTampilkan = function simpanLokalDanTampilkan(idOrder, waktuOrder) {
    try {
      var raw = localStorage.getItem(STORAGE_RIWAYAT_KEY),
        list = raw ? JSON.parse(raw) : [];
      list.unshift({
        id: idOrder,
        noTrx: "-",
        waktu: waktuOrder,
        atasNama: atasNama,
        mejaLabel: mejaLabel,
        noHp: noHp,
        detailItems: detailItems,
        subtotal: r.subtotal,
        kodeVoucher: r.kodeVoucher,
        diskon: r.diskon,
        total: r.totalAkhir,
        metode: metodeBayarPelanggan,
        statusBayar: statusBayar,
        buktiTransfer: buktiKirim,
        kasir: "-",
        status: "Sedang Ditinjau"
      });
      localStorage.setItem(STORAGE_RIWAYAT_KEY, JSON.stringify(list));
    } catch (e) {}
    if (typeof window.daftarkanPesananPelacak === "function") {
      window.daftarkanPesananPelacak({
        id: idOrder,
        waktu: waktuOrder,
        atasNama: atasNama,
        mejaLabel: mejaLabel,
        noHp: noHp,
        detailItems: detailItems,
        total: r.totalAkhir,
        metode: metodeBayarPelanggan,
        statusBayar: statusBayar,
        status: "Sedang Ditinjau"
      });
    }
    document.getElementById("order-modal-title").innerHTML = '<svg class="ui-svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-3px;margin-right:7px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>Pesanan Terkirim</span>';
    document.getElementById("order-form-view").style.display = "none";
    document.getElementById("order-sent-view").style.display = "block";
    document.getElementById("sent-status-pill").innerText = metodeBayarPelanggan === "Tunai" ? "\u23F3 Belum Dibayar (Tunai) \u2022 Menunggu ke Kasir" : "\uD83D\uDD0E Menunggu Cek Kasir (".concat(metodeBayarPelanggan, ") \u2022 Bukti Terlampir");
    document.getElementById("sent-instruction-text").innerText = metodeBayarPelanggan === "Tunai" ? "Silakan langsung menuju ke kasir untuk melakukan pembayaran Tunai agar pesanan Anda segera diproses." : "Bukti pembayaran Anda sudah diterima. Kasir akan mengecek mutasi masuk terlebih dahulu sebelum memproses pesanan.";
    document.getElementById("sent-summary-box").innerHTML = "\n        <div class=\"sent-row\"><span>ID Pesanan</span><strong>".concat(idOrder, "</strong></div>\n        <div class=\"sent-row\"><span>Atas Nama</span><strong>").concat(atasNama, "</strong></div>\n        <div class=\"sent-row\"><span>Nomor Meja</span><strong>").concat(mejaLabel, "</strong></div>\n        <div class=\"sent-row\"><span>Metode</span><strong>").concat(metodeBayarPelanggan, " (").concat(statusBayar, ")</strong></div>\n        <div class=\"sent-row\"><span>Menu</span><span style=\"text-align:right; max-width:60%;\">").concat(detailItems, "</span></div>\n        <div class=\"sent-row\" style=\"border-top:1px solid var(--espresso-200); padding-top:6px; margin-top:6px; font-weight:800;\"><span>Total Tagihan</span><span style=\"color:var(--accent-primary);\">Rp ").concat(r.totalAkhir.toLocaleString("id-ID"), "</span></div>\n      ");
  };
  try {
    fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "kirimPesananPelanggan",
        atasNama: atasNama,
        meja: mejaLabel,
        noHp: noHp,
        detail: detailItems,
        subtotal: r.subtotal,
        kodeVoucher: r.kodeVoucher,
        diskon: r.diskon,
        total: r.totalAkhir,
        metode: metodeBayarPelanggan,
        statusBayar: statusBayar,
        buktiTransfer: buktiKirim
      })
    }).then(function (res) {
      return res.json();
    }).then(function (data) {
      btn.disabled = false;
      pilihBayarPelanggan(metodeBayarPelanggan);
      if (!data || !data.success) {
        tampilkanToast("⚠️ Gagal ke server: " + (data && data.message || "Cek izin Apps Script"));
        return;
      }
      if (r.kodeVoucher && memberAktif && Array.isArray(memberAktif.claimedVouchers)) {
        var vUsed = memberAktif.claimedVouchers.find(function (v) {
          return v.kode === r.kodeVoucher;
        });
        if (vUsed) vUsed.statusPakai = "Terpakai";
        simpanMemberLokal();
        perbaruiUIMember();
      }
      simpanLokalDanTampilkan(data.idPesanan, data.waktu || new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
      }) + " WIB");
    }).catch(function () {
      btn.disabled = false;
      pilihBayarPelanggan(metodeBayarPelanggan);
      tampilkanToast("⚠️ Koneksi ke server gagal. Coba beberapa saat lagi.");
    });
  } catch (e) {}
}
function selesaiKirimPesanan() {
  catatanPesanan = [];
  hapusBuktiTransfer();
  perbaruiBarEstimasi();
  tutupModalEstimasi();
  terapkanFilter();
  if (typeof window.sinkronPelacakPesanan === "function") {
    setTimeout(function () { window.sinkronPelacakPesanan(false); }, 600);
  }
}
function buatKartuMenu(item, ikon) {
  var nb = bersihkanNamaMenu(item.nama),
    habis = apakahStokHabis(item),
    best = apakahBestSeller(item),
    qty = hitungQtyMenu(nb);
  var minuman = isMinuman(item.kategori);
  var card = document.createElement("div");
  card.className = "card" + (habis ? " out-of-stock" : qty > 0 ? " selected-card" : "");
  var bestBadge = best ? "<span class=\"bestseller-pill\"><svg class=\"cat-svg star-svg\" width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"/></svg><span>BEST SELLER</span></span>" : "";
  var tagKartu = habis ? "Stok sedang kosong" : minuman ? (isMenuMineral(nb) ? "HOT Gratis / ICE +2rb" : "Pilihan HOT / ICE") : (isMenuIndomie(nb) ? "Sudah 1 Telur · Double +3rb" : "Siap Saji");
  var actionControlHTML = "";
  if (habis) {
    actionControlHTML = "<span class=\"soldout-footer-label\">Tidak Tersedia</span>";
  } else if (qty > 0) {
    actionControlHTML = "<div class=\"menu-stepper\"><button type=\"button\" class=\"step-minus-btn\" aria-label=\"Kurangi pesanan\">\u2212</button><span class=\"step-qty-val\">" + qty + "</span><button type=\"button\" class=\"step-plus-btn\" aria-label=\"Tambah pesanan\">+</button></div>";
  } else {
    actionControlHTML = "<button type=\"button\" class=\"pick-btn\" aria-label=\"Tambah pesanan\">+</button>";
  }
  card.innerHTML = "<div class=\"card-top\"><div>".concat(bestBadge, "<h3>").concat(nb, "</h3><span class=\"card-cat-tag\">").concat(ikon, " ").concat(tagKartu, "</span></div>").concat(habis ? "<span class=\"soldout-badge\">\uD83D\uDEAB STOK HABIS</span>" : qty > 0 ? "<span class=\"qty-badge\">".concat(qty, "x</span>") : "", "</div><div class=\"card-bottom\"><div class=\"price\">Rp ").concat(Number(item.harga).toLocaleString("id-ID"), "</div>").concat(actionControlHTML, "</div>");
  var minusBtn = card.querySelector(".step-minus-btn");
  if (minusBtn) {
    minusBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      kurangiDariEstimasi(item);
    });
  }
  var plusBtn = card.querySelector(".step-plus-btn") || card.querySelector(".pick-btn");
  if (plusBtn) {
    plusBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      tambahKeEstimasi(item);
    });
  }
  card.addEventListener("click", function () {
    return tambahKeEstimasi(item);
  });
  return card;
}
function renderBestSellerSection(items) {
  var container = document.getElementById("bestseller-container");
  var bestItems = items.filter(function (i) {
    return apakahBestSeller(i);
  });
  if (bestItems.length === 0) {
    container.innerHTML = "";
    return;
  }
  var ikonMap = {
      "Coffee": "<svg class=\"cat-svg\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 8h1a4 4 0 1 1 0 8h-1\"/><path d=\"M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z\"/><line x1=\"6\" y1=\"2\" x2=\"6\" y2=\"4\"/><line x1=\"10\" y1=\"2\" x2=\"10\" y2=\"4\"/><line x1=\"14\" y1=\"2\" x2=\"14\" y2=\"4\"/></svg>",
      "Soft Drink": "<svg class=\"cat-svg\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 8h12l-1.3 11.4a2 2 0 0 1-2 1.6H9.3a2 2 0 0 1-2-1.6L6 8Z\"/><path d=\"M5 8h14\"/><path d=\"m12 8 2-5h3\"/><path d=\"M9.5 13.5h5\"/></svg>",
      "Tea": "<svg class=\"cat-svg\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/></svg>",
      "Makanan Ringan": "<svg class=\"cat-svg\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 18h20\"/><path d=\"M4 18a8 8 0 0 1 16 0\"/><path d=\"M12 6v4\"/><path d=\"M10 6h4\"/></svg>"
    };
  var sec = document.createElement("section");
  sec.className = "bestseller-section";
  sec.innerHTML = "<div class=\"bestseller-header\"><h2 class=\"bestseller-title\"><span class=\"cat-icon-medallion\" aria-hidden=\"true\"><svg class=\"cat-svg star-svg\" width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"/></svg></span><span>Menu Best Seller</span></h2><span class=\"category-count\">".concat(bestItems.length, " favorit</span></div>");
  var grid = document.createElement("div");
  grid.className = "grid";
  bestItems.forEach(function (item) {
    var ikon = ikonMap[(item.kategori || "").trim()] || "⭐";
    grid.appendChild(buatKartuMenu(item, ikon));
  });
  sec.appendChild(grid);
  container.innerHTML = "";
  container.appendChild(sec);
}
function renderMenuTerkelompok(items) {
  var container = document.getElementById("menu-container");
  if (items.length === 0) {
    container.innerHTML = "<div class=\"state-box\">Menu tidak ditemukan.</div>";
    return;
  }
  container.innerHTML = "";
  var urutan = ["Coffee", "Soft Drink", "Tea", "Makanan Ringan"],
    ikonMap = {
      "Coffee": "<svg class=\"cat-svg\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 8h1a4 4 0 1 1 0 8h-1\"/><path d=\"M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z\"/><line x1=\"6\" y1=\"2\" x2=\"6\" y2=\"4\"/><line x1=\"10\" y1=\"2\" x2=\"10\" y2=\"4\"/><line x1=\"14\" y1=\"2\" x2=\"14\" y2=\"4\"/></svg>",
      "Soft Drink": "<svg class=\"cat-svg\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 8h12l-1.3 11.4a2 2 0 0 1-2 1.6H9.3a2 2 0 0 1-2-1.6L6 8Z\"/><path d=\"M5 8h14\"/><path d=\"m12 8 2-5h3\"/><path d=\"M9.5 13.5h5\"/></svg>",
      "Tea": "<svg class=\"cat-svg\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/></svg>",
      "Makanan Ringan": "<svg class=\"cat-svg\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 18h20\"/><path d=\"M4 18a8 8 0 0 1 16 0\"/><path d=\"M12 6v4\"/><path d=\"M10 6h4\"/></svg>"
    },
    grup = {};
  items.forEach(function (i) {
    var k = (i.kategori || "Lainnya").trim();
    if (!grup[k]) grup[k] = [];
    grup[k].push(i);
  });
  _toConsumableArray(new Set([].concat(urutan, _toConsumableArray(Object.keys(grup))))).forEach(function (kat) {
    var km = Object.keys(grup).find(function (k) {
      return k.toLowerCase() === kat.toLowerCase();
    }) || kat;
    if (!grup[km] || grup[km].length === 0) return;
    var list = grup[km];
    delete grup[km];
    var sec = document.createElement("div");
    sec.className = "category-section";
    var ikon = ikonMap[kat] || "<svg class=\"cat-svg\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>";
    sec.innerHTML = "<div class=\"category-header\"><h2 class=\"category-title\"><span class=\"cat-icon-medallion\" aria-hidden=\"true\">".concat(ikon, "</span><span class=\"cat-title-text\">").concat(km, "</span></h2><span class=\"category-count\">").concat(list.length, " menu</span></div>");
    var grid = document.createElement("div");
    grid.className = "grid";
    list.forEach(function (item) {
      return grid.appendChild(buatKartuMenu(item, ikon));
    });
    sec.appendChild(grid);
    container.appendChild(sec);
  });
}

/* === NATIVE LIVE CHAT PELANGGAN === */
var LC_STORAGE_KEY = "amanlahlek_livechat_session_v1";
var lcSession = null;
var lcMessages = [];
var lcPanelOpen = false;
var lcPollTimer = null;
var lcUnreadCount = 0;
var lcLastKasirMsgId = "";
var lcInitialLoaded = false;
function lcEscapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function lcFormatJam(waktu) {
  var s = String(waktu || "");
  var m = s.match(/(\d{1,2}:\d{2})/);
  if (m) return m[1];
  return s.substring(0, 5);
}
function lcBunyiBalasan() {
  try {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    var ctx = new AudioCtx();
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.setValueAtTime(880, now + 0.11);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {}
}
function muatSesiLiveChat() {
  try {
    var raw = localStorage.getItem(LC_STORAGE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.sessionId && parsed.nama) {
        lcSession = parsed;
      }
    }
  } catch (e) {}
}
function simpanSesiLiveChat() {
  try {
    if (lcSession) localStorage.setItem(LC_STORAGE_KEY, JSON.stringify(lcSession));
  } catch (e) {}
}
function perbaruiBadgeLiveChat() {
  var b = document.getElementById("lc-unread-badge");
  if (!b) return;
  if (lcUnreadCount > 0 && !lcPanelOpen) {
    b.innerText = String(lcUnreadCount);
    b.classList.add("show");
  } else {
    b.innerText = "0";
    b.classList.remove("show");
  }
}
function perbaruiPosisiLiveChat() {
  var bar = document.getElementById("estimator-bar");
  var fab = document.getElementById("livechat-fab");
  var panel = document.getElementById("livechat-panel");
  var hasBar = bar && bar.classList.contains("show");
  if (fab) {
    if (hasBar) fab.classList.add("has-est-bar");else fab.classList.remove("has-est-bar");
  }
  if (panel) {
    if (hasBar) panel.classList.add("has-est-bar");else panel.classList.remove("has-est-bar");
  }
}
function pilihMejaLiveChat(val) {
  var el = document.getElementById("lc-meja-input");
  if (el) el.value = val;
  var chips = document.querySelectorAll("#lc-setup-view .lc-table-chip");
  for (var i = 0; i < chips.length; i++) {
    if ((chips[i].textContent || "").trim() === val) {
      chips[i].classList.add("active");
    } else {
      chips[i].classList.remove("active");
    }
  }
}
function bukaTutupLiveChat() {
  if (lcPanelOpen) tutupLiveChat();else bukaLiveChat();
}
function bukaLiveChat() {
  var panel = document.getElementById("livechat-panel");
  if (!panel) return;
  lcPanelOpen = true;
  lcUnreadCount = 0;
  perbaruiBadgeLiveChat();
  perbaruiPosisiLiveChat();
  panel.classList.add("show");
  if (lcSession) {
    tampilkanViewChatLiveChat();
    muatPesanLiveChat(true);
  } else {
    tampilkanViewSetupLiveChat();
  }
  aturPollingLiveChat();
}
function tutupLiveChat() {
  var panel = document.getElementById("livechat-panel");
  if (panel) panel.classList.remove("show");
  lcPanelOpen = false;
  aturPollingLiveChat();
}
function tampilkanViewSetupLiveChat() {
  var setup = document.getElementById("lc-setup-view");
  var chat = document.getElementById("lc-chat-view");
  if (setup) setup.style.display = "block";
  if (chat) chat.classList.remove("show");
  var namaInput = document.getElementById("lc-nama-input");
  var mejaInput = document.getElementById("lc-meja-input");
  if (namaInput && !namaInput.value.trim()) {
    var orderName = document.getElementById("cust-order-name");
    if (lcSession && lcSession.nama) namaInput.value = lcSession.nama;else if (orderName && orderName.value.trim()) namaInput.value = orderName.value.trim();else if (typeof memberAktif !== "undefined" && memberAktif && memberAktif.nama) namaInput.value = memberAktif.nama;
  }
  if (mejaInput && !mejaInput.value.trim()) {
    var orderTable = document.getElementById("cust-table-number");
    if (lcSession && lcSession.meja) mejaInput.value = lcSession.meja;else if (orderTable && orderTable.value.trim()) mejaInput.value = orderTable.value.trim();
  }
}
function tampilkanViewChatLiveChat() {
  var setup = document.getElementById("lc-setup-view");
  var chat = document.getElementById("lc-chat-view");
  if (setup) setup.style.display = "none";
  if (chat) chat.classList.add("show");
  var idText = document.getElementById("lc-identity-text");
  if (idText && lcSession) {
    idText.innerText = lcSession.nama + " • " + lcSession.meja;
  }
  renderPesanLiveChat(true);
}
function ubahIdentitasLiveChat() {
  tampilkanViewSetupLiveChat();
}
function mulaiSesiLiveChat() {
  var namaEl = document.getElementById("lc-nama-input");
  var mejaEl = document.getElementById("lc-meja-input");
  var nama = namaEl ? namaEl.value.trim() : "";
  var meja = mejaEl ? mejaEl.value.trim() : "";
  if (!nama) {
    tampilkanToast("Masukkan nama Anda terlebih dahulu.");
    return;
  }
  if (!meja) {
    tampilkanToast("Isi nomor meja atau pilih Bungkus.");
    return;
  }
  var sid = lcSession && lcSession.sessionId ? lcSession.sessionId : "LC-" + Date.now() + "-" + Math.floor(Math.random() * 900 + 100);
  lcSession = {
    sessionId: sid,
    nama: nama,
    meja: meja
  };
  simpanSesiLiveChat();
  tampilkanViewChatLiveChat();
  if (typeof sinkronTokenPushSekarang === 'function') sinkronTokenPushSekarang();
  muatPesanLiveChat(true);
  aturPollingLiveChat();
}
function renderPesanLiveChat(scrollBottom) {
  var box = document.getElementById("lc-messages");
  if (!box) return;
  var html = '<div class="lc-msg-row kasir"><div class="lc-bubble">Halo Kak! Selamat datang di <strong>AmanLahLek Coffee Angkringan</strong>. Ada yang bisa Kasir bantu?<div class="lc-bubble-meta">Kasir AmanLahLek</div></div></div>';
  for (var i = 0; i < lcMessages.length; i++) {
    var m = lcMessages[i];
    var isMe = m.pengirim === "Pelanggan";
    var cls = isMe ? "me" : "kasir";
    var senderLabel = isMe ? "Anda" : m.nama || "Kasir";
    html += '<div class="lc-msg-row ' + cls + '"><div class="lc-bubble">' + lcEscapeHtml(m.pesan).replace(/\n/g, "<br>") + '<div class="lc-bubble-meta">' + lcEscapeHtml(senderLabel) + ' • ' + lcEscapeHtml(lcFormatJam(m.waktu)) + '</div>' + '</div></div>';
  }
  box.innerHTML = html;
  if (scrollBottom) {
    box.scrollTop = box.scrollHeight;
  }
}
function muatPesanLiveChat(forceScroll) {
  if (!lcSession || !lcSession.sessionId) return;
  try {
    fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "getPesanChat",
        sessionId: lcSession.sessionId
      })
    }).then(function (res) {
      return res.json();
    }).then(function (data) {
      if (data && data.success && Array.isArray(data.messages)) {
        var prevLen = lcMessages.length;
        lcMessages = data.messages;
        var newestKasirId = "";
        for (var i = lcMessages.length - 1; i >= 0; i--) {
          if (lcMessages[i].pengirim === "Kasir") {
            newestKasirId = lcMessages[i].id;
            break;
          }
        }
        if (lcInitialLoaded && newestKasirId && newestKasirId !== lcLastKasirMsgId) {
          lcBunyiBalasan();
          if (!lcPanelOpen) {
            lcUnreadCount++;
            perbaruiBadgeLiveChat();
            tampilkanToast("💬 Balasan baru dari Kasir AmanLahLek");
          }
        }
        if (newestKasirId) lcLastKasirMsgId = newestKasirId;
        lcInitialLoaded = true;
        if (lcPanelOpen) {
          renderPesanLiveChat(forceScroll || lcMessages.length > prevLen);
        }
      }
    }).catch(function () {});
  } catch (e) {}
}
function kirimCepatLiveChat(teks) {
  var inp = document.getElementById("lc-input");
  if (inp) inp.value = teks;
  kirimPesanLiveChat();
}
function kirimPesanLiveChat() {
  if (!lcSession) {
    tampilkanViewSetupLiveChat();
    return;
  }
  var inp = document.getElementById("lc-input");
  var btn = document.getElementById("lc-send-btn");
  if (!inp) return;
  var teks = String(inp.value || "").trim().replace(/[<>&"]/g, "");
  if (!teks) return;
  inp.value = "";
  if (btn) {
    btn.disabled = true;
    btn.innerText = "...";
  }
  var now = new Date();
  var hh = String(now.getHours());
  if (hh.length < 2) hh = "0" + hh;
  var mm = String(now.getMinutes());
  if (mm.length < 2) mm = "0" + mm;
  var tempMsg = {
    id: "TEMP-" + Date.now(),
    sessionId: lcSession.sessionId,
    waktu: hh + ":" + mm + ":00",
    pengirim: "Pelanggan",
    nama: lcSession.nama,
    meja: lcSession.meja,
    pesan: teks
  };
  lcMessages.push(tempMsg);
  renderPesanLiveChat(true);
  try {
    fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "kirimPesanChat",
        sessionId: lcSession.sessionId,
        pengirim: "Pelanggan",
        nama: lcSession.nama,
        meja: lcSession.meja,
        pesan: teks
      })
    }).then(function (res) {
      return res.json();
    }).then(function (data) {
      if (btn) {
        btn.disabled = false;
        btn.innerText = "Kirim";
      }
      if (data && data.success) {
        muatPesanLiveChat(true);
      } else {
        tampilkanToast(data && data.message ? data.message : "Gagal mengirim pesan.");
      }
    }).catch(function () {
      if (btn) {
        btn.disabled = false;
        btn.innerText = "Kirim";
      }
      tampilkanToast("Koneksi terganggu, pesan gagal terkirim.");
    });
  } catch (e) {
    if (btn) {
      btn.disabled = false;
      btn.innerText = "Kirim";
    }
  }
}
function aturPollingLiveChat() {
  if (lcPollTimer) {
    clearInterval(lcPollTimer);
    lcPollTimer = null;
  }
  if (!lcSession) return;
  var intervalMs = lcPanelOpen ? 5000 : 15000;
  lcPollTimer = setInterval(function () {
    muatPesanLiveChat(false);
  }, intervalMs);
}
window.addEventListener("DOMContentLoaded", function () {
  muatSesiLiveChat();
  perbaruiPosisiLiveChat();
  if (lcSession) {
    muatPesanLiveChat(false);
    aturPollingLiveChat();
  }
});

/* --- Inline Script #4 --- */

window.addEventListener("DOMContentLoaded", function () {
  if (typeof window.initAmanLahLekPWA === "function") {
    window.initAmanLahLekPWA({
      role: "pelanggan",
      installBtnId: "pwa-install-btn",
      pushBtnId: "pwa-push-btn",
      iosModalId: "ios-install-modal",
      getNama: function () {
        if (typeof memberAktif !== "undefined" && memberAktif && memberAktif.nama) return memberAktif.nama;
        if (typeof lcSession !== "undefined" && lcSession && lcSession.nama) return lcSession.nama;
        return "Pelanggan";
      },
      getIdentifier: function () {
        var ids = [];
        if (typeof memberAktif !== "undefined" && memberAktif && memberAktif.noHp) ids.push(memberAktif.noHp);
        if (typeof lcSession !== "undefined" && lcSession && lcSession.sessionId) ids.push(lcSession.sessionId);
        return ids.join("|");
      },
      onForegroundPush: function (payload, notif, data) {
        var text = (notif.title ? notif.title + " — " : "") + (notif.body || "Ada pembaruan baru.");
        if (typeof tampilkanToast === "function") tampilkanToast(text);
        if (data && data.type === "chat" && typeof muatPesanLiveChat === "function") {
          muatPesanLiveChat(true);
        }
      }
    });
  }
});


/* --- Inline Script #5 --- */

/* === MODERN SCROLL PROGRESS & SECTION DOTS (PURE ES5, UNIVERSAL SCROLL FIX) === */
(function() {
  var ticking = false;
  var dotTargets = [];

  function getScrollTop() {
    var w = window.pageYOffset || 0;
    var d = (document.documentElement && document.documentElement.scrollTop) || 0;
    var b = (document.body && document.body.scrollTop) || 0;
    return Math.max(w, d, b);
  }

  function setScrollTop(y) {
    window.scrollTo(0, y);
    if (document.documentElement) document.documentElement.scrollTop = y;
    if (document.body) document.body.scrollTop = y;
  }

  function smoothScrollToY(targetY) {
    var startY = getScrollTop();
    var diff = targetY - startY;
    var duration = 360;
    var startTime = null;
    if (Math.abs(diff) < 4) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScrollTop(targetY);
      updateScrollIndicators();
      return;
    }
    function step(ts) {
      if (!startTime) startTime = ts;
      var elapsed = ts - startTime;
      var t = Math.min(1, elapsed / duration);
      var ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      setScrollTop(Math.round(startY + diff * ease));
      updateScrollIndicators();
      if (t < 1) {
        if (window.requestAnimationFrame) window.requestAnimationFrame(step);
        else setTimeout(function() { step(new Date().getTime()); }, 16);
      }
    }
    if (window.requestAnimationFrame) window.requestAnimationFrame(step);
    else { setScrollTop(targetY); updateScrollIndicators(); }
  }

  function buildScrollDots() {
    var nav = document.getElementById("scroll-dots-nav");
    if (!nav) return;
    var candidates = [];
    var headerEl = document.querySelector("header");
    if (headerEl) candidates.push({ el: headerEl, label: "Beranda" });

    var promoEl = document.querySelector(".promo-section");
    if (promoEl && promoEl.offsetHeight > 20) candidates.push({ el: promoEl, label: "Promo & Voucher" });

    var bgEl = document.querySelector(".boardgame-section");
    if (bgEl && bgEl.offsetHeight > 20) candidates.push({ el: bgEl, label: "Board Game" });

    var bestEl = document.querySelector(".bestseller-section");
    if (bestEl && bestEl.offsetHeight > 20) candidates.push({ el: bestEl, label: "Best Seller" });

    var cats = document.querySelectorAll(".category-section");
    for (var i = 0; i < cats.length; i++) {
      var titleEl = cats[i].querySelector(".category-title");
      var lbl = titleEl ? (titleEl.textContent || titleEl.innerText || "Menu").replace(/^\s+|\s+$/g, "") : ("Menu " + (i + 1));
      if (cats[i].offsetHeight > 20) {
        candidates.push({ el: cats[i], label: lbl });
      }
    }

    dotTargets = candidates;
    if (dotTargets.length < 2) {
      nav.style.display = "none";
      return;
    }
    nav.style.display = "flex";
    var html = "";
    for (var j = 0; j < dotTargets.length; j++) {
      var safeLbl = String(dotTargets[j].label).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      html += '<button type="button" class="scroll-dot-btn' + (j === 0 ? ' active' : '') + '" data-dot-idx="' + j + '" aria-label="Ke bagian ' + safeLbl + '">' +
        '<span class="scroll-dot-tip">' + safeLbl + '</span>' +
        '<span class="scroll-dot-core"></span>' +
      '</button>';
    }
    nav.innerHTML = html;

    var btns = nav.querySelectorAll(".scroll-dot-btn");
    for (var k = 0; k < btns.length; k++) {
      btns[k].addEventListener("click", function() {
        var idx = Number(this.getAttribute("data-dot-idx"));
        if (!dotTargets[idx] || !dotTargets[idx].el) return;
        var rect = dotTargets[idx].el.getBoundingClientRect();
        var targetY = Math.max(0, getScrollTop() + rect.top - 16);
        smoothScrollToY(targetY);
      });
    }
    updateScrollIndicators();
  }

  function updateScrollIndicators() {
    ticking = false;
    var bar = document.getElementById("scroll-progress-bar");
    var scrollTop = getScrollTop();
    var viewH = window.innerHeight || (document.documentElement && document.documentElement.clientHeight) || 0;
    var fullH = Math.max(
      (document.body && document.body.scrollHeight) || 0,
      (document.documentElement && document.documentElement.scrollHeight) || 0
    );
    var docHeight = Math.max(0, fullH - viewH);
    var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (bar) {
      bar.style.width = pct.toFixed(1) + "%";
      bar.style.opacity = pct > 0.5 ? "1" : "0";
    }

    var nav = document.getElementById("scroll-dots-nav");
    if (!nav || dotTargets.length < 2) return;
    var activeIdx = 0;
    var triggerY = scrollTop + ((viewH || 600) * 0.32);
    for (var i = 0; i < dotTargets.length; i++) {
      if (!dotTargets[i].el || !dotTargets[i].el.getBoundingClientRect) continue;
      var rect = dotTargets[i].el.getBoundingClientRect();
      var topAbs = scrollTop + rect.top;
      if (topAbs <= triggerY) activeIdx = i;
    }
    if (pct >= 96) activeIdx = dotTargets.length - 1;

    var btns = nav.querySelectorAll(".scroll-dot-btn");
    for (var j = 0; j < btns.length; j++) {
      if (j === activeIdx) {
        if (btns[j].className.indexOf("active") === -1) btns[j].className += " active";
      } else {
        btns[j].className = btns[j].className.replace(/\bactive\b/g, "").replace(/^\s+|\s+$/g, "");
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(updateScrollIndicators);
      else setTimeout(updateScrollIndicators, 16);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("scroll", onScroll, { passive: true });
  if (document.body) document.body.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("touchmove", onScroll, { passive: true });
  window.addEventListener("resize", function() { buildScrollDots(); });
  window.addEventListener("load", function() {
    buildScrollDots();
    setTimeout(buildScrollDots, 1000);
    setTimeout(buildScrollDots, 2500);
  });
  window.rebuildScrollDots = buildScrollDots;
})();


/* --- Inline Script #6 --- */


/* === ENHANCED 3-LAYER PARALLAX ENGINE (with reduced-motion support) === */
(function() {
  var pTick = false;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  function getY() {
    var w = window.pageYOffset || 0;
    var d = (document.documentElement && document.documentElement.scrollTop) || 0;
    var b = (document.body && document.body.scrollTop) || 0;
    return Math.max(w, d, b);
  }

  function applyParallax() {
    pTick = false;
    var y = getY();
    var header = document.querySelector("header");
    if (!header) return;
    var h = header.offsetHeight || 340;
    if (y > h + 120) return;

    var bg = document.getElementById("hero-parallax-bg");
    if (bg) {
      var bgY = Math.round(y * 0.36);
      var tBg = "translate3d(0, " + bgY + "px, 0)";
      bg.style.webkitTransform = tBg;
      bg.style.transform = tBg;
    }

    var hero = document.querySelector("header > .brand-hero-center");
    if (hero) {
      var fgY = Math.round(y * 0.16);
      var op = Math.max(0.25, 1 - (y / (h * 1.15)));
      var tFg = "translate3d(0, " + fgY + "px, 0)";
      hero.style.webkitTransform = tFg;
      hero.style.transform = tFg;
      hero.style.opacity = op.toFixed(3);
    }
  }

  function onParallaxScroll() {
    if (!pTick) {
      pTick = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(applyParallax);
      else setTimeout(applyParallax, 16);
    }
  }

  window.addEventListener("scroll", onParallaxScroll, { passive: true });
  document.addEventListener("scroll", onParallaxScroll, { passive: true });
  if (document.body) document.body.addEventListener("scroll", onParallaxScroll, { passive: true });
  window.addEventListener("touchmove", onParallaxScroll, { passive: true });
  window.addEventListener("load", applyParallax);
})();



/* --- Inline Script #7 --- */

/* === PARTICLE TEXT EFFECT — ANGKRINGAN AMANLAHLEK HERO (REDESIGNED HIGH-CONTRAST BOLD, PURE ES5) === */
(function () {
  // Tiap slide punya versi 1-baris (desktop) & 2-baris (HP) agar huruf tetap besar & super jelas
  var SLIDES = [
    {
      desktop: ["Angkringan AmanLahLek"],
      mobile: ["ANGKRINGAN", "AMANLAHLEK"],
      color: { r: 255, g: 248, b: 232 },
      accent: { r: 247, g: 208, b: 132 }
    },
    {
      desktop: ["Coffee & Angkringan"],
      mobile: ["COFFEE &", "ANGKRINGAN"],
      color: { r: 255, g: 229, b: 168 },
      accent: { r: 255, g: 247, b: 230 }
    },
    {
      desktop: ["Jl. Nibung Ujung, Medan"],
      mobile: ["JL. NIBUNG UJUNG", "MEDAN"],
      color: { r: 255, g: 243, b: 218 },
      accent: { r: 242, g: 196, b: 112 }
    }
  ];

  function generateRandomPos(cx, cy, mag) {
    var angle = Math.random() * Math.PI * 2;
    return {
      x: cx + Math.cos(angle) * mag,
      y: cy + Math.sin(angle) * mag
    };
  }

  function Particle() {
    this.pos = { x: 0, y: 0 };
    this.vel = { x: 0, y: 0 };
    this.acc = { x: 0, y: 0 };
    this.target = { x: 0, y: 0 };
    this.closeEnoughTarget = 72;
    this.maxSpeed = 7.2;
    this.maxForce = 0.52;
    this.particleSize = 2.2;
    this.isKilled = false;
    this.startColor = { r: 247, g: 208, b: 132 };
    this.targetColor = { r: 255, g: 248, b: 232 };
    this.colorWeight = 0;
    this.colorBlendRate = 0.035;
  }

  Particle.prototype.move = function () {
    var dx = this.target.x - this.pos.x;
    var dy = this.target.y - this.pos.y;
    var distance = Math.sqrt(dx * dx + dy * dy);
    var proximityMult = distance < this.closeEnoughTarget ? (distance / this.closeEnoughTarget) : 1;

    var tx = 0, ty = 0;
    if (distance > 0.001) {
      tx = (dx / distance) * this.maxSpeed * proximityMult;
      ty = (dy / distance) * this.maxSpeed * proximityMult;
    }

    var sx = tx - this.vel.x;
    var sy = ty - this.vel.y;
    var sMag = Math.sqrt(sx * sx + sy * sy);
    if (sMag > 0.001) {
      sx = (sx / sMag) * this.maxForce;
      sy = (sy / sMag) * this.maxForce;
    }

    this.acc.x += sx;
    this.acc.y += sy;
    this.vel.x += this.acc.x;
    this.vel.y += this.acc.y;
    this.pos.x += this.vel.x;
    this.pos.y += this.vel.y;
    this.acc.x = 0;
    this.acc.y = 0;
  };

  Particle.prototype.draw = function (ctx) {
    if (this.colorWeight < 1.0) {
      this.colorWeight = Math.min(this.colorWeight + this.colorBlendRate, 1.0);
    }
    var r = Math.round(this.startColor.r + (this.targetColor.r - this.startColor.r) * this.colorWeight);
    var g = Math.round(this.startColor.g + (this.targetColor.g - this.startColor.g) * this.colorWeight);
    var b = Math.round(this.startColor.b + (this.targetColor.b - this.startColor.b) * this.colorWeight);
    ctx.fillStyle = "rgb(" + r + "," + g + "," + b + ")";
    ctx.fillRect(this.pos.x - this.particleSize * 0.5, this.pos.y - this.particleSize * 0.5, this.particleSize, this.particleSize);
  };

  Particle.prototype.kill = function (w, h) {
    if (!this.isKilled) {
      var rp = generateRandomPos(w / 2, h / 2, (w + h) * 0.56);
      this.target.x = rp.x;
      this.target.y = rp.y;
      this.startColor = {
        r: this.startColor.r + (this.targetColor.r - this.startColor.r) * this.colorWeight,
        g: this.startColor.g + (this.targetColor.g - this.startColor.g) * this.colorWeight,
        b: this.startColor.b + (this.targetColor.b - this.startColor.b) * this.colorWeight
      };
      this.targetColor = { r: 22, g: 14, b: 9 };
      this.colorWeight = 0;
      this.isKilled = true;
    }
  };

  function initHeroParticleText() {
    var canvas = document.getElementById("brand-particle-canvas");
    var fallbackH1 = document.getElementById("brand-special-title");
    if (!canvas || !canvas.getContext) {
      if (fallbackH1) fallbackH1.className = "";
      return;
    }

    // Hormati preferensi prefers-reduced-motion
    var reducedMotion = false;
    try {
      reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {}

    var ctx = canvas.getContext("2d");
    var particles = [];
    var slideIndex = 0;
    var frameCount = 0;
    var cssW = 340;
    var cssH = 106;
    var dpr = 1;
    var pointer = { x: -999, y: -999, active: false };

    function resizeCanvas() {
      var rect = canvas.getBoundingClientRect();
      cssW = Math.max(260, Math.round(rect.width || 340));
      cssH = Math.max(92, Math.round(rect.height || 106));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawStaticFallback(slide) {
      ctx.clearRect(0, 0, cssW, cssH);
      var lines = cssW < 520 ? slide.mobile : slide.desktop;
      var fontFamily = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgb(" + slide.color.r + "," + slide.color.g + "," + slide.color.b + ")";
      if (lines.length === 2) {
        var f1 = Math.min(22, Math.round(cssH * 0.22));
        var f2 = Math.min(44, Math.round(cssH * 0.42));
        while (f2 > 22) {
          ctx.font = "800 " + f2 + "px " + fontFamily;
          if (ctx.measureText(lines[1]).width <= cssW * 0.92) break;
          f2 -= 2;
        }
        ctx.font = "700 " + f1 + "px " + fontFamily;
        ctx.fillStyle = "rgb(" + slide.accent.r + "," + slide.accent.g + "," + slide.accent.b + ")";
        ctx.fillText(lines[0], cssW / 2, cssH * 0.30);
        ctx.font = "800 " + f2 + "px " + fontFamily;
        ctx.fillStyle = "rgb(" + slide.color.r + "," + slide.color.g + "," + slide.color.b + ")";
        ctx.fillText(lines[1], cssW / 2, cssH * 0.67);
      } else {
        var fs = Math.min(54, Math.round(cssH * 0.56));
        while (fs > 24) {
          ctx.font = "800 " + fs + "px " + fontFamily;
          if (ctx.measureText(lines[0]).width <= cssW * 0.92) break;
          fs -= 2;
        }
        ctx.fillText(lines[0], cssW / 2, cssH / 2 + 2);
      }
    }

    function nextSlide(slide) {
      if (reducedMotion) {
        drawStaticFallback(slide);
        return;
      }

      var off = document.createElement("canvas");
      off.width = cssW;
      off.height = cssH;
      var octx = off.getContext("2d");

      var lines = cssW < 520 ? slide.mobile : slide.desktop;
      var fontFamily = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillStyle = "#ffffff";

      var splitY = cssH * 0.44;
      if (lines.length === 2) {
        var fTop = Math.min(24, Math.round(cssH * 0.24));
        var fBot = Math.min(46, Math.round(cssH * 0.44));
        while (fTop > 14) {
          octx.font = "800 " + fTop + "px " + fontFamily;
          if (octx.measureText(lines[0]).width <= cssW * 0.88) break;
          fTop -= 1;
        }
        while (fBot > 22) {
          octx.font = "800 " + fBot + "px " + fontFamily;
          if (octx.measureText(lines[1]).width <= cssW * 0.94) break;
          fBot -= 2;
        }
        octx.font = "800 " + fTop + "px " + fontFamily;
        octx.fillText(lines[0], cssW / 2, cssH * 0.28);
        octx.font = "800 " + fBot + "px " + fontFamily;
        octx.fillText(lines[1], cssW / 2, cssH * 0.67);
      } else {
        var fs = Math.min(58, Math.round(cssH * 0.56));
        while (fs > 24) {
          octx.font = "800 " + fs + "px " + fontFamily;
          if (octx.measureText(lines[0]).width <= cssW * 0.92) break;
          fs -= 2;
        }
        octx.font = "800 " + fs + "px " + fontFamily;
        octx.fillText(lines[0], cssW / 2, cssH / 2 + 2);
      }

      var imgData;
      try {
        imgData = octx.getImageData(0, 0, cssW, cssH).data;
      } catch (e) {
        return;
      }

      // Sampling padat (step 2) agar setiap huruf tebal & super terbaca
      var step = cssW < 520 ? 2 : 2;
      var coords = [];
      for (var y = 0; y < cssH; y += step) {
        for (var x = 0; x < cssW; x += step) {
          var alpha = imgData[(y * cssW + x) * 4 + 3];
          if (alpha > 110) {
            coords.push({ x: x, y: y, isTop: lines.length === 2 && y < splitY });
          }
        }
      }

      var maxParticles = cssW < 520 ? 1500 : 2100;
      if (coords.length > maxParticles) {
        var stride = coords.length / maxParticles;
        var slim = [];
        for (var k = 0; k < maxParticles; k++) {
          slim.push(coords[Math.floor(k * stride)]);
        }
        coords = slim;
      }

      for (var s = coords.length - 1; s > 0; s--) {
        var j = Math.floor(Math.random() * (s + 1));
        var tmp = coords[s];
        coords[s] = coords[j];
        coords[j] = tmp;
      }

      var pIdx = 0;
      for (var c = 0; c < coords.length; c++) {
        var pt = coords[c];
        var baseCol = pt.isTop ? slide.accent : slide.color;
        var p;
        if (pIdx < particles.length) {
          p = particles[pIdx];
          p.isKilled = false;
          pIdx++;
        } else {
          p = new Particle();
          var rp = generateRandomPos(cssW / 2, cssH / 2, (cssW + cssH) * 0.50);
          p.pos.x = rp.x;
          p.pos.y = rp.y;
          p.maxSpeed = Math.random() * 4.8 + 4.8;
          p.maxForce = p.maxSpeed * 0.085;
          p.particleSize = cssW < 520 ? 2.15 : 2.35;
          p.colorBlendRate = Math.random() * 0.035 + 0.022;
          particles.push(p);
          pIdx++;
        }

        p.startColor = {
          r: p.startColor.r + (p.targetColor.r - p.startColor.r) * p.colorWeight,
          g: p.startColor.g + (p.targetColor.g - p.startColor.g) * p.colorWeight,
          b: p.startColor.b + (p.targetColor.b - p.startColor.b) * p.colorWeight
        };
        p.targetColor = {
          r: Math.min(255, Math.max(0, baseCol.r + Math.round((Math.random() - 0.5) * 14))),
          g: Math.min(255, Math.max(0, baseCol.g + Math.round((Math.random() - 0.5) * 12))),
          b: Math.min(255, Math.max(0, baseCol.b + Math.round((Math.random() - 0.5) * 10)))
        };
        p.colorWeight = 0;
        p.target.x = pt.x;
        p.target.y = pt.y;
      }

      for (var rIdx = pIdx; rIdx < particles.length; rIdx++) {
        particles[rIdx].kill(cssW, cssH);
      }
    }

    function isHeroVisible() {
      if (document.hidden) return false;
      var rect = canvas.getBoundingClientRect();
      return rect.bottom > -20 && rect.top < (window.innerHeight || 800) + 20;
    }

    function animate() {
      requestAnimationFrame(animate);
      if (reducedMotion || !isHeroVisible()) return;

      // Trail halus transparan yang cepat bersih agar bentuk huruf tajam & kontras
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.restore();

      for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];

        if (pointer.active) {
          var pdx = p.pos.x - pointer.x;
          var pdy = p.pos.y - pointer.y;
          var pDist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pDist < 44 && pDist > 0.5) {
            var push = (44 - pDist) / 44;
            p.vel.x += (pdx / pDist) * push * 5.2;
            p.vel.y += (pdy / pDist) * push * 5.2;
          }
        }

        p.move();
        p.draw(ctx);

        if (p.isKilled) {
          if (p.pos.x < -12 || p.pos.x > cssW + 12 || p.pos.y < -12 || p.pos.y > cssH + 12) {
            particles.splice(i, 1);
          }
        }
      }

      frameCount++;
      if (frameCount % 270 === 0) {
        slideIndex = (slideIndex + 1) % SLIDES.length;
        nextSlide(SLIDES[slideIndex]);
      }
    }

    function updatePointer(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
    }

    canvas.addEventListener("mousemove", function (e) { updatePointer(e.clientX, e.clientY); });
    canvas.addEventListener("mouseleave", function () { pointer.active = false; });
    canvas.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener("touchmove", function (e) {
      if (e.touches && e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener("touchend", function () { pointer.active = false; });
    canvas.addEventListener("click", function () {
      slideIndex = (slideIndex + 1) % SLIDES.length;
      frameCount = 0;
      nextSlide(SLIDES[slideIndex]);
    });

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resizeCanvas();
        nextSlide(SLIDES[slideIndex]);
      }, 180);
    });

    resizeCanvas();
    nextSlide(SLIDES[0]);
    if (!reducedMotion) animate();

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
      document.fonts.ready.then(function () {
        resizeCanvas();
        nextSlide(SLIDES[slideIndex]);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeroParticleText);
  } else {
    initHeroParticleText();
  }
})();


/* --- Inline Script #8 --- */

/* === 60FPS SCROLL-PAUSE GUARD (PURE ES5, ZERO LAYOUT THRASH) === */
(function() {
  var scrollTimer = null;
  var scrolling = false;

  function onAnyScroll() {
    if (!scrolling) {
      scrolling = true;
      if (document.body && document.body.className.indexOf("is-scrolling") === -1) {
        document.body.className = (document.body.className ? document.body.className + " " : "") + "is-scrolling";
      }
    }
    if (scrollTimer) clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function() {
      scrolling = false;
      if (document.body) {
        document.body.className = document.body.className.replace(/\bis-scrolling\b/g, "").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
      }
    }, 120);
  }

  window.addEventListener("scroll", onAnyScroll, { passive: true });
  document.addEventListener("scroll", onAnyScroll, { passive: true });
})();


/* --- Inline Script #9 --- */

/* === ATELIER SEMANTIC TOAST UPGRADE (PURE ES5, iOS 9+ & ANDROID 5+ SAFE) === */
(function() {
  var atelierToastTimer = null;

  function escToastHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripLeadingIcon(txt) {
    return String(txt || "").replace(/^\s*(?:\uD83D\uDEAB|\u2705|\u274C|\u26A0\uFE0F?|\u2139\uFE0F?|\uD83D\uDD14|\uD83C\uDF9F\uFE0F?)\s*/g, "");
  }

  window.tampilkanToast = function(pesan) {
    var t = document.getElementById("toast-notice");
    if (!t) return;
    var raw = String(pesan || "");
    var low = raw.toLowerCase();
    var kind = "gold";
    var label = "Pemberitahuan";
    var svg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';

    if (raw.indexOf("\uD83D\uDEAB") !== -1 || raw.indexOf("\u274C") !== -1 || low.indexOf("habis") !== -1 || low.indexOf("gagal") !== -1 || low.indexOf("maaf") !== -1 || low.indexOf("salah") !== -1 || low.indexOf("tidak ") !== -1 || low.indexOf("kosong") !== -1) {
      kind = "danger";
      label = low.indexOf("habis") !== -1 ? "Stok Habis" : "Perhatian";
      svg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>';
    } else if (raw.indexOf("\u2705") !== -1 || low.indexOf("berhasil") !== -1 || low.indexOf("ditambahkan") !== -1 || low.indexOf("tersimpan") !== -1 || low.indexOf("terkirim") !== -1 || low.indexOf("diklaim") !== -1 || low.indexOf("lunas") !== -1 || low.indexOf("selesai") !== -1) {
      kind = "success";
      label = "Berhasil";
      svg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
    }

    var cleanMsg = stripLeadingIcon(raw) || raw;
    t.className = "toast-notice toast-" + kind;
    t.innerHTML =
      '<span class="toast-icon-badge" aria-hidden="true">' + svg + '</span>' +
      '<span class="toast-text-wrap">' +
        '<span class="toast-eyebrow">' + label + '</span>' +
        '<span class="toast-msg">' + escToastHtml(cleanMsg) + '</span>' +
      '</span>';

    void t.offsetWidth;
    t.className = "toast-notice toast-" + kind + " show";

    if (atelierToastTimer) clearTimeout(atelierToastTimer);
    atelierToastTimer = setTimeout(function() {
      t.className = "toast-notice toast-" + kind;
    }, 2800);
  };
})();


/* --- Inline Script #10 --- */

function toggleSectionAccordion(sectionId) {
  var el = document.getElementById(sectionId);
  if (!el) return;
  if (el.classList.contains("is-collapsed")) {
    el.classList.remove("is-collapsed");
  } else {
    el.classList.add("is-collapsed");
  }
  if (typeof window.rebuildScrollDots === "function") {
    setTimeout(window.rebuildScrollDots, 80);
  }
}


/* --- Inline Script #11 --- */

function toggleMemberPinVisibility() {
  var inp = document.getElementById("member-pin");
  if (!inp) return;
  inp.type = inp.type === "password" ? "text" : "password";
}


/* --- Inline Script #12 --- */

(function () {
  var TRACKER_KEY = "amanlahlek_tracker_aktif_v1";
  var trackerTimer = null;

  function todayKey() {
    var d = new Date();
    var m = String(d.getMonth() + 1);
    var day = String(d.getDate());
    return d.getFullYear() + "-" + (m.length < 2 ? "0" + m : m) + "-" + (day.length < 2 ? "0" + day : day);
  }
  function escHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function normSt(s) {
    var v = String(s || "").toLowerCase();
    if (v.indexOf("selesai") !== -1) return "Selesai";
    if (v.indexOf("proses") !== -1) return "Sedang Diproses";
    return "Sedang Ditinjau";
  }
  function normBayar(s) {
    var v = String(s || "").toLowerCase();
    if (v.indexOf("sudah") !== -1 || v.indexOf("lunas") !== -1) return "Lunas";
    if (v.indexOf("cek") !== -1 || v.indexOf("menunggu") !== -1) return "Menunggu Cek Kasir";
    return "Belum Dibayar";
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(TRACKER_KEY);
      if (!raw) return { tanggal: todayKey(), orders: [], dismissed: [] };
      var obj = JSON.parse(raw);
      if (!obj || obj.tanggal !== todayKey()) {
        return { tanggal: todayKey(), orders: [], dismissed: [] };
      }
      if (!Array.isArray(obj.orders)) obj.orders = [];
      if (!Array.isArray(obj.dismissed)) obj.dismissed = [];
      return obj;
    } catch (e) {
      return { tanggal: todayKey(), orders: [], dismissed: [] };
    }
  }
  function saveState(st) {
    try {
      localStorage.setItem(TRACKER_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function renderTracker() {
    var sec = document.getElementById("order-tracker-section");
    var listEl = document.getElementById("order-tracker-list");
    if (!sec || !listEl) return;
    var st = loadState();
    var visible = [];
    for (var i = 0; i < st.orders.length; i++) {
      var o = st.orders[i];
      if (st.dismissed.indexOf(o.id) === -1) visible.push(o);
    }
    if (visible.length === 0) {
      sec.style.display = "none";
      listEl.innerHTML = "";
      return;
    }
    sec.style.display = "block";
    var html = "";
    for (var j = 0; j < visible.length; j++) {
      var ord = visible[j];
      var status = normSt(ord.status);
      var pay = normBayar(ord.statusBayar);
      var isDone = status === "Selesai";
      var stepIdx = isDone ? 2 : (status === "Sedang Diproses" ? 1 : 0);
      var s0 = stepIdx === 0 ? "active" : "done";
      var s1 = stepIdx === 1 ? "active" : (stepIdx > 1 ? "done" : "");
      var s2 = stepIdx === 2 ? "active" : "";
      html += '<div class="ot-card' + (isDone ? ' is-done' : '') + '">' +
        '<div class="ot-card-top">' +
          '<div class="ot-meta">' + escHtml(ord.mejaLabel || "Meja") + ' · ' + escHtml(ord.atasNama || "Pelanggan") + '<small>' + escHtml(ord.waktu || "") + '</small></div>' +
          '<span class="ot-pay-pill' + (pay === "Lunas" ? ' paid' : '') + '">' + escHtml(pay) + '</span>' +
        '</div>' +
        '<div class="ot-steps">' +
          '<div class="ot-step ' + s0 + '">1. Ditinjau</div>' +
          '<div class="ot-step ' + s1 + '">2. Diproses</div>' +
          '<div class="ot-step ' + s2 + '">3. Selesai</div>' +
        '</div>' +
        '<p class="ot-items">' + escHtml(ord.detailItems || "-") + '</p>' +
        '<div class="ot-foot">' +
          '<span class="ot-total">Total: Rp ' + (Number(ord.total) || 0).toLocaleString("id-ID") + '</span>' +
          (isDone ? '<button type="button" class="ot-dismiss-btn" onclick="sembunyikanPelacakOrder(\'' + escHtml(ord.id).replace(/'/g, "\\'") + '\')">Sembunyikan</button>' : '<span style="font-size:0.72rem;color:#C7B69B;">Diperbarui otomatis</span>') +
        '</div>' +
      '</div>';
    }
    listEl.innerHTML = html;
  }

  window.daftarkanPesananPelacak = function (ord) {
    if (!ord || !ord.id) return;
    var st = loadState();
    var exists = false;
    for (var i = 0; i < st.orders.length; i++) {
      if (st.orders[i].id === ord.id) {
        st.orders[i] = ord;
        exists = true;
        break;
      }
    }
    if (!exists) st.orders.unshift(ord);
    st.orders = st.orders.slice(0, 8);
    saveState(st);
    renderTracker();
    mulaiPollingPelacak();
  };

  window.sembunyikanPelacakOrder = function (id) {
    var st = loadState();
    if (st.dismissed.indexOf(id) === -1) st.dismissed.push(id);
    saveState(st);
    renderTracker();
  };

  window.sinkronPelacakPesanan = function (manual) {
    var st = loadState();
    var hpMember = (typeof memberAktif !== "undefined" && memberAktif && memberAktif.noHp) ? String(memberAktif.noHp).replace(/[^0-9]/g, "") : "";
    var activeIds = [];
    for (var i = 0; i < st.orders.length; i++) {
      if (st.dismissed.indexOf(st.orders[i].id) === -1) activeIds.push(st.orders[i].id);
    }
    if (activeIds.length === 0 && !hpMember) {
      renderTracker();
      return;
    }
    try {
      fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({ action: "getPesananMasuk" })
      }).then(function (res) {
        return res.json();
      }).then(function (data) {
        if (!data || !data.success || !Array.isArray(data.orders)) return;
        var stNow = loadState();
        var newlyDone = false;
        var mapLocal = {};
        for (var a = 0; a < stNow.orders.length; a++) {
          mapLocal[stNow.orders[a].id] = stNow.orders[a];
        }
        for (var k = 0; k < data.orders.length; k++) {
          var srv = data.orders[k];
          if (!srv || !srv.id) continue;
          var matchedById = Boolean(mapLocal[srv.id]);
          var srvHp = String(srv.noHp || "").replace(/[^0-9]/g, "");
          var matchedByHp = Boolean(hpMember && srvHp && srvHp === hpMember && normSt(srv.status) !== "Selesai");
          if (matchedById) {
            var prevSt = normSt(mapLocal[srv.id].status);
            var nextSt = normSt(srv.status);
            if (prevSt !== "Selesai" && nextSt === "Selesai") newlyDone = true;
            mapLocal[srv.id].status = srv.status;
            mapLocal[srv.id].statusBayar = srv.statusBayar;
            if (srv.detailItems) mapLocal[srv.id].detailItems = srv.detailItems;
            if (srv.total) mapLocal[srv.id].total = srv.total;
            if (srv.mejaLabel) mapLocal[srv.id].mejaLabel = srv.mejaLabel;
          } else if (matchedByHp && stNow.dismissed.indexOf(srv.id) === -1) {
            stNow.orders.unshift({
              id: srv.id,
              waktu: srv.waktu || "",
              atasNama: srv.atasNama || "Member",
              mejaLabel: srv.mejaLabel || "Meja",
              noHp: srv.noHp || "",
              detailItems: srv.detailItems || "",
              total: srv.total || 0,
              metode: srv.metode || "",
              statusBayar: srv.statusBayar || "Belum Dibayar",
              status: srv.status || "Sedang Ditinjau"
            });
            mapLocal[srv.id] = stNow.orders[0];
          }
        }
        stNow.orders = stNow.orders.slice(0, 8);
        saveState(stNow);
        renderTracker();
        if (newlyDone && typeof tampilkanToast === "function") {
          tampilkanToast("Pesanan Anda sudah Selesai dan siap dinikmati!");
        } else if (manual && typeof tampilkanToast === "function") {
          tampilkanToast("Status pesanan diperbarui.");
        }
      }).catch(function () {});
    } catch (e) {}
  };

  function mulaiPollingPelacak() {
    if (trackerTimer) return;
    trackerTimer = setInterval(function () {
      var st = loadState();
      var hasUnfinished = false;
      for (var i = 0; i < st.orders.length; i++) {
        if (st.dismissed.indexOf(st.orders[i].id) === -1 && normSt(st.orders[i].status) !== "Selesai") {
          hasUnfinished = true;
          break;
        }
      }
      if (hasUnfinished) {
        window.sinkronPelacakPesanan(false);
      }
    }, 18000);
  }

  setTimeout(function () {
    renderTracker();
    window.sinkronPelacakPesanan(false);
    mulaiPollingPelacak();
  }, 900);
})();


/* --- Inline Script #13 --- */

(function () {
  var STORE_KEY = "amanlahlek_status_toko_v1";
  var storeCfg = {
    mode: "auto",
    openTime: "17:00",
    closeTime: "23:30",
    note: ""
  };

  function toMinutes(hhmm) {
    var m = String(hhmm || "").match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return -1;
    return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  }

  window.apakahTokoBukaPelanggan = function () {
    var mode = storeCfg.mode || "auto";
    var openStr = storeCfg.openTime || "17:00";
    var closeStr = storeCfg.closeTime || "23:30";
    if (mode === "open") {
      return { isOpen: true, openTime: openStr, closeTime: closeStr, note: storeCfg.note || "" };
    }
    if (mode === "closed") {
      return { isOpen: false, openTime: openStr, closeTime: closeStr, note: storeCfg.note || "" };
    }
    var now = new Date();
    var curMin = now.getHours() * 60 + now.getMinutes();
    var oMin = toMinutes(openStr);
    var cMin = toMinutes(closeStr);
    var isOpen = true;
    if (oMin >= 0 && cMin >= 0 && oMin !== cMin) {
      if (oMin < cMin) {
        isOpen = curMin >= oMin && curMin < cMin;
      } else {
        isOpen = curMin >= oMin || curMin < cMin;
      }
    }
    return { isOpen: isOpen, openTime: openStr, closeTime: closeStr, note: storeCfg.note || "" };
  };

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.openTime) storeCfg = parsed;
      }
    } catch (e) {}
  }

  function renderBannerAndLock() {
    var ev = window.apakahTokoBukaPelanggan();
    var banner = document.getElementById("store-status-banner");
    var titleEl = document.getElementById("sb-title");
    var subEl = document.getElementById("sb-sub");
    var pillEl = document.getElementById("sb-hours-pill");
    if (banner) banner.classList.toggle("is-closed", !ev.isOpen);
    if (pillEl) pillEl.innerText = ev.openTime + " – " + ev.closeTime + " WIB";
    if (ev.isOpen) {
      if (titleEl) titleEl.innerText = "Angkringan Sedang Buka";
      if (subEl) subEl.innerText = "Silakan pilih menu dan kirim pesanan langsung ke kasir";
    } else {
      if (titleEl) titleEl.innerText = "Angkringan Sedang Tutup";
      if (subEl) subEl.innerText = ev.note ? ev.note : ("Anda tetap bisa melihat daftar menu. Pemesanan dibuka pukul " + ev.openTime + " WIB.");
    }
    var submitBtn = document.getElementById("submit-order-btn");
    if (submitBtn) {
      if (!ev.isOpen) {
        submitBtn.disabled = true;
        submitBtn.classList.add("store-closed-locked");
        submitBtn.innerText = "Angkringan Sedang Tutup (Buka " + ev.openTime + " WIB)";
      } else if (submitBtn.classList.contains("store-closed-locked")) {
        submitBtn.disabled = false;
        submitBtn.classList.remove("store-closed-locked");
        if (typeof pilihBayarPelanggan === "function" && typeof metodeBayarPelanggan !== "undefined") {
          pilihBayarPelanggan(metodeBayarPelanggan);
        }
      }
    }
  }

  function fetchStatusFromServer() {
    try {
      fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({ action: "getStatusToko" })
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.success && d.statusToko) {
          storeCfg = {
            mode: d.statusToko.mode || "auto",
            openTime: d.statusToko.openTime || "17:00",
            closeTime: d.statusToko.closeTime || "23:30",
            note: d.statusToko.note || ""
          };
          try { localStorage.setItem(STORE_KEY, JSON.stringify(storeCfg)); } catch (e) {}
          renderBannerAndLock();
        }
      }).catch(function () {});
    } catch (e) {}
  }

  var origBukaEst = window.bukaModalEstimasi;
  if (typeof origBukaEst === "function") {
    window.bukaModalEstimasi = function () {
      var res = origBukaEst.apply(this, arguments);
      setTimeout(renderBannerAndLock, 30);
      return res;
    };
  }

  window.addEventListener("storage", function (e) {
    if (e.key === STORE_KEY) {
      loadLocal();
      renderBannerAndLock();
    }
  });

  loadLocal();
  setTimeout(function () {
    renderBannerAndLock();
    fetchStatusFromServer();
  }, 500);
  setInterval(renderBannerAndLock, 30000);
  setInterval(fetchStatusFromServer, 60000);
})();


/* --- Inline Script #14 --- */

(function () {
  function liftToastToBody() {
    var t = document.getElementById("toast-notice") || document.querySelector(".toast-notice") || document.getElementById("toast");
    if (t && document.body && t.parentNode !== document.body) {
      document.body.appendChild(t);
    }
    if (t) {
      t.style.zIndex = "2147483647";
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", liftToastToBody);
  } else {
    liftToastToBody();
  }
  var origToast = window.tampilkanToast;
  if (typeof origToast === "function") {
    window.tampilkanToast = function () {
      liftToastToBody();
      return origToast.apply(this, arguments);
    };
  }
})();


/* --- Inline Script #15 --- */

(function () {
  function escG(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  window.tampilkanPetunjukCheckout = function (items, flags) {
    var box = document.getElementById("est-validation-hint");
    var nameEl = document.getElementById("cust-order-name");
    var tableEl = document.getElementById("cust-table-number");
    var hintName = document.getElementById("hint-cust-name");
    var hintTable = document.getElementById("hint-cust-table");

    if (nameEl && hintName) {
      var missN = flags && flags.missingName;
      nameEl.classList.toggle("input-guide-error", Boolean(missN));
      hintName.classList.toggle("show", Boolean(missN));
      if (missN) {
        nameEl.classList.add("guide-shake");
        setTimeout(function () { nameEl.classList.remove("guide-shake"); }, 420);
      }
    }
    if (tableEl && hintTable) {
      var missT = flags && flags.missingTable;
      tableEl.classList.toggle("input-guide-error", Boolean(missT));
      hintTable.classList.toggle("show", Boolean(missT));
      if (missT) {
        tableEl.classList.add("guide-shake");
        setTimeout(function () { tableEl.classList.remove("guide-shake"); }, 420);
      }
    }
    if (box) {
      if (!items || items.length === 0) {
        box.classList.remove("show");
        box.innerHTML = "";
      } else {
        var liHtml = "";
        for (var i = 0; i < items.length; i++) {
          liHtml += "<li>" + escG(items[i]) + "</li>";
        }
        box.innerHTML = '<div class="est-validation-hint-title"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>Lengkapi data berikut sebelum kirim:</div><ul>' + liHtml + "</ul>";
        box.classList.add("show");
      }
    }
  };

  window.bersihkanPetunjukCheckout = function (field) {
    var nameEl = document.getElementById("cust-order-name");
    var tableEl = document.getElementById("cust-table-number");
    var hintName = document.getElementById("hint-cust-name");
    var hintTable = document.getElementById("hint-cust-table");
    var box = document.getElementById("est-validation-hint");

    if (field === "name" || field === "all") {
      if (nameEl) nameEl.classList.remove("input-guide-error");
      if (hintName) hintName.classList.remove("show");
    }
    if (field === "table" || field === "all") {
      if (tableEl) tableEl.classList.remove("input-guide-error");
      if (hintTable) hintTable.classList.remove("show");
    }
    if (box && box.classList.contains("show")) {
      if (field === "all") {
        box.classList.remove("show");
        box.innerHTML = "";
        return;
      }
      var rem = [];
      if (typeof catatanPesanan !== "undefined" && typeof isMinuman === "function") {
        for (var i = 0; i < catatanPesanan.length; i++) {
          if (isMinuman(catatanPesanan[i].kategori) && !catatanPesanan[i].suhu) {
            rem.push("Pilih suhu HOT atau ICE untuk " + catatanPesanan[i].nama);
            break;
          }
        }
      }
      if (nameEl && !nameEl.value.trim()) rem.push("Isi Atas Nama Pemesan");
      if (tableEl && !tableEl.value.trim()) rem.push("Pilih Nomor Meja (1–6) atau Bungkus");
      if (typeof metodeBayarPelanggan !== "undefined" && (metodeBayarPelanggan === "QRIS" || metodeBayarPelanggan === "Transfer") && typeof buktiTransferBase64 !== "undefined" && !buktiTransferBase64) {
        rem.push("Unggah foto/screenshot bukti transfer " + metodeBayarPelanggan);
      }
      if (rem.length === 0) {
        box.classList.remove("show");
        box.innerHTML = "";
      } else {
        var liHtml = "";
        for (var k = 0; k < rem.length; k++) liHtml += "<li>" + escG(rem[k]) + "</li>";
        box.innerHTML = '<div class="est-validation-hint-title"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>Lengkapi data berikut sebelum kirim:</div><ul>' + liHtml + "</ul>";
      }
    }
  };

  var origPilihMeja = window.pilihMejaPelanggan;
  if (typeof origPilihMeja === "function") {
    window.pilihMejaPelanggan = function () {
      var res = origPilihMeja.apply(this, arguments);
      window.bersihkanPetunjukCheckout("table");
      return res;
    };
  }
  var origPilihSuhu = window.pilihSuhuEstimasi;
  if (typeof origPilihSuhu === "function") {
    window.pilihSuhuEstimasi = function () {
      var res = origPilihSuhu.apply(this, arguments);
      window.bersihkanPetunjukCheckout("temp");
      return res;
    };
  }
  var origSemuaSuhu = window.aturSemuaSuhuEstimasi;
  if (typeof origSemuaSuhu === "function") {
    window.aturSemuaSuhuEstimasi = function () {
      var res = origSemuaSuhu.apply(this, arguments);
      window.bersihkanPetunjukCheckout("temp");
      return res;
    };
  }
})();


/* --- Inline Script #16 --- */

(function () {
  var STORAGE_PREFIX = "amanlahlek_collab_seen_";
  var SERVER_CACHE_KEY = "amanlahlek_collab_server_v1";

  function terapkanKonfigServer(obj) {
    if (!obj || typeof obj !== "object") return;
    window.AMANLAHLEK_COLLAB_POPUP = obj;
    try { localStorage.setItem(SERVER_CACHE_KEY, JSON.stringify(obj)); } catch (e) {}
    var miniBar = document.getElementById("collab-mini-bar");
    if (!obj.aktif) {
      window.tutupPopupCollab();
      if (miniBar) miniBar.className = "collab-mini-bar";
      return;
    }
    isiKontenCollab(obj);
    if (!sudahLihatHariIni(obj)) {
      var modal = document.getElementById("collab-promo-modal");
      if (modal && modal.className.indexOf("is-open") === -1) {
        window.bukaPopupCollab(false);
      }
    }
  }

  function sinkronCollabDariServer() {
    if (typeof API_URL === "undefined" || !API_URL) return;
    fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ action: "getCollabPromo" })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.success && res.hasSaved && res.collabPromo) {
          terapkanKonfigServer(res.collabPromo);
        }
      })
      .catch(function () {});
  }


  function getTodayKey() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
  }

  function getCollabCfg() {
    var cfg = window.AMANLAHLEK_COLLAB_POPUP;
    if (!cfg || !cfg.aktif) return null;
    return cfg;
  }

  function sudahLihatHariIni(cfg) {
    if (!cfg.tampilkanSekaliPerHari) return false;
    try {
      var key = STORAGE_PREFIX + (cfg.idKampanye || "default");
      return localStorage.getItem(key) === getTodayKey();
    } catch (e) {
      return false;
    }
  }

  function tandaiSudahLihat(cfg) {
    try {
      var key = STORAGE_PREFIX + (cfg.idKampanye || "default");
      localStorage.setItem(key, getTodayKey());
    } catch (e) {}
  }

  function muatPosterCollab(cfg) {
    var img = document.getElementById("collab-poster-img");
    if (!img) return;
    if (img.getAttribute("data-loaded") === (cfg.gambar || "")) return;
    img.onerror = function () {
      if (cfg.gambarFallback && img.src !== cfg.gambarFallback) {
        img.onerror = null;
        img.src = cfg.gambarFallback;
      }
    };
    img.src = cfg.gambar || cfg.gambarFallback || "";
    img.alt = (cfg.namaBrand || "Kolaborasi") + " - " + (cfg.judul || "Merchandise");
    img.setAttribute("data-loaded", cfg.gambar || "");
  }

  function isiKontenCollab(cfg) {
    var badgeEl = document.getElementById("collab-badge-el");
    var priceEl = document.getElementById("collab-price-el");
    var brandEl = document.getElementById("collab-brand-el");
    var judulEl = document.getElementById("collab-judul-el");
    var subEl = document.getElementById("collab-sub-el");
    var ctaBtn = document.getElementById("collab-cta-btn");
    var dismissBtn = document.getElementById("collab-dismiss-btn");
    var miniBar = document.getElementById("collab-mini-bar");
    var miniEye = document.getElementById("collab-mini-eyebrow");
    var miniTitle = document.getElementById("collab-mini-title");

    if (badgeEl) badgeEl.textContent = cfg.badge || "OFFICIAL MERCH COLLAB";
    if (priceEl) {
      if (cfg.harga && String(cfg.harga).replace(/\s+/g, "") !== "") {
        priceEl.textContent = cfg.harga;
        priceEl.style.display = "inline-block";
      } else {
        priceEl.style.display = "none";
      }
    }
    if (brandEl) brandEl.textContent = cfg.namaBrand || "";
    if (judulEl) {
      judulEl.textContent = cfg.judul || "";
      judulEl.style.display = cfg.judul ? "block" : "none";
    }
    if (subEl) {
      subEl.textContent = cfg.subjudul || "";
      subEl.style.display = cfg.subjudul ? "block" : "none";
    }
    if (ctaBtn) ctaBtn.textContent = cfg.teksTombolUtama || "Tanya / Pesan di Kasir";
    if (dismissBtn) dismissBtn.textContent = cfg.teksTombolTutup || "Lihat Menu Dulu";

    if (miniBar) {
      if (cfg.tampilkanBarPromo) {
        if (miniEye) miniEye.textContent = cfg.badge || "OFFICIAL MERCH COLLAB";
        if (miniTitle) {
          miniTitle.textContent = (cfg.namaBrand || "Merchandise") + (cfg.judul ? " \u2014 " + cfg.judul : "");
        }
        miniBar.className = "collab-mini-bar is-visible";
      } else {
        miniBar.className = "collab-mini-bar";
      }
    }
  }

  window.bukaPopupCollab = function (paksa) {
    var cfg = getCollabCfg();
    if (!cfg) return;
    if (!paksa && sudahLihatHariIni(cfg)) return;
    var modal = document.getElementById("collab-promo-modal");
    if (!modal) return;
    isiKontenCollab(cfg);
    muatPosterCollab(cfg);
    modal.className = "collab-overlay is-open";
    tandaiSudahLihat(cfg);
  };

  window.tutupPopupCollab = function () {
    var modal = document.getElementById("collab-promo-modal");
    if (modal) modal.className = "collab-overlay";
  };

  function jalankanAksiUtamaCollab() {
    var cfg = getCollabCfg();
    window.tutupPopupCollab();
    if (!cfg) return;
    if (cfg.aksiTombol === "link" && cfg.urlTujuan) {
      window.open(cfg.urlTujuan, "_blank");
      return;
    }
    if (cfg.aksiTombol === "chat") {
      if (typeof window.bukaLiveChat === "function") {
        window.bukaLiveChat();
        setTimeout(function () {
          var inp = document.getElementById("lc-input");
          if (inp && cfg.pesanOtomatisChat) {
            inp.value = cfg.pesanOtomatisChat;
            try { inp.focus(); } catch (e) {}
          }
        }, 260);
      } else if (typeof window.tampilkanToast === "function") {
        window.tampilkanToast("Silakan tanyakan stok merchandise langsung ke kasir.");
      }
    }
  }

  function initCollabPopup() {
    try {
      var cachedSrv = localStorage.getItem(SERVER_CACHE_KEY);
      if (cachedSrv) {
        var parsedSrv = JSON.parse(cachedSrv);
        if (parsedSrv && typeof parsedSrv === "object") {
          window.AMANLAHLEK_COLLAB_POPUP = parsedSrv;
        }
      }
    } catch (e) {}
    setTimeout(sinkronCollabDariServer, 1200);
    var cfg = getCollabCfg();
    var miniBar = document.getElementById("collab-mini-bar");
    if (!cfg) {
      if (miniBar) miniBar.className = "collab-mini-bar";
      return;
    }
    isiKontenCollab(cfg);

    var modal = document.getElementById("collab-promo-modal");
    var ctaBtn = document.getElementById("collab-cta-btn");
    var dismissBtn = document.getElementById("collab-dismiss-btn");

    if (modal) {
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) window.tutupPopupCollab();
      });
    }
    if (ctaBtn) ctaBtn.addEventListener("click", jalankanAksiUtamaCollab);
    if (dismissBtn) dismissBtn.addEventListener("click", window.tutupPopupCollab);
    if (miniBar) {
      miniBar.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          window.bukaPopupCollab(true);
        }
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") window.tutupPopupCollab();
    });

    if (!sudahLihatHariIni(cfg)) {
      var delayMs = Math.max(400, Math.round((Number(cfg.tundaMunculDetik) || 1.6) * 1000));
      setTimeout(function () {
        window.bukaPopupCollab(false);
      }, delayMs);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCollabPopup);
  } else {
    initCollabPopup();
  }
})();

